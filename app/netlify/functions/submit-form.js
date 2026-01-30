// Netlify/Vercel serverless function to proxy Google Form submissions
// This bypasses CORS issues

exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const { name, email, phone, course, message } = JSON.parse(event.body);
    
    // Your Google Form ID
    const formId = '1FAIpQLSfnOlau9aa6mwjCf1Q94itzqrzb5Uw0SGkglTlj9ZR9VqyyZw';
    
    // Create form data
    const formData = new URLSearchParams();
    formData.append('entry.1022036005', name);
    formData.append('entry.1296885950', email);
    formData.append('entry.208391542', phone);
    formData.append('entry.514281279', course);
    formData.append('entry.497267600', message);
    
    // Submit to Google Forms
    const response = await fetch(`https://docs.google.com/forms/d/e/${formId}/formResponse`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString()
    });
    
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: JSON.stringify({ success: true, message: 'Form submitted successfully' })
    };
    
  } catch (error) {
    console.error('Error submitting form:', error);
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({ success: false, error: 'Failed to submit form' })
    };
  }
};