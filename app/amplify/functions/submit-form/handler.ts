import type { APIGatewayProxyHandler } from 'aws-lambda';

export const handler: APIGatewayProxyHandler = async (event) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  // Handle preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: '',
    };
  }

  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { name, email, phone, course, message, timestamp } = body;

    // Validate required fields
    if (!name || !email || !phone || !course) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing required fields' }),
      };
    }

    // Here you can:
    // 1. Save to DynamoDB
    // 2. Send email via SES
    // 3. Store in S3
    // 4. Send to external service

    // For now, just log the submission
    console.log('Form submission received:', {
      name,
      email,
      phone,
      course,
      message,
      timestamp,
      userAgent: event.headers['User-Agent'],
      sourceIp: event.requestContext.identity.sourceIp,
    });

    // You could also forward to Google Forms here as a backup
    try {
      const formData = new URLSearchParams();
      formData.append('entry.1022036005', name);
      formData.append('entry.1296885950', email);
      formData.append('entry.208391542', phone);
      formData.append('entry.514281279', course);
      formData.append('entry.497267600', message);

      await fetch('https://docs.google.com/forms/d/e/1FAIpQLSfnOlau9aa6mwjCf1Q94itzqrzb5Uw0SGkglTlj9ZR9VqyyZw/formResponse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString(),
      });
    } catch (googleFormError) {
      console.error('Failed to submit to Google Forms:', googleFormError);
      // Don't fail the main request if Google Forms fails
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        message: 'Form submitted successfully',
        id: `enquiry_${Date.now()}`,
      }),
    };
  } catch (error) {
    console.error('Error processing form submission:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' }),
    };
  }
};