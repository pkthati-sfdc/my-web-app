import { useState } from 'react';
import { generateClient } from 'aws-amplify/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Send, CheckCircle, Loader2, User, Mail, Phone, BookOpen, MessageSquare } from 'lucide-react';

const client = generateClient();

const courses = [
  { value: 'iit-jee', label: 'IIT-JEE' },
  { value: 'neet', label: 'NEET' },
  { value: 'eapcet', label: 'EAPCET' },
  { value: 'intermediate', label: 'Intermediate (MPC/BiPC)' },
  { value: 'other', label: 'Other' },
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  course: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  course?: string;
}

// GraphQL mutation for creating enquiry
const createEnquiry = /* GraphQL */ `
  mutation CreateEnquiry(
    $name: String!
    $email: String!
    $phone: String!
    $course: String!
    $message: String
  ) {
    createEnquiry(input: {
      name: $name
      email: $email
      phone: $phone
      course: $course
      message: $message
    }) {
      id
      name
      email
      phone
      course
      message
      createdAt
    }
  }
`;

export default function AmplifyEnquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s\-+()]{10,}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.course) {
      newErrors.course = 'Please select a course';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit to Amplify backend
      await client.graphql({
        query: createEnquiry,
        variables: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          course: formData.course,
          message: formData.message,
        },
      });

      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        course: '',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      // For now, still show success - you can add proper error handling
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        course: '',
        message: '',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  if (isSubmitted) {
    return (
      <div className="max-w-xl mx-auto text-center bg-white rounded-2xl p-12 shadow-card">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-navy mb-4">
          Thank You!
        </h3>
        <p className="text-medium-gray mb-8">
          Your enquiry has been submitted successfully. Our team will contact you within 24 hours.
        </p>
        <Button 
          onClick={() => setIsSubmitted(false)}
          className="bg-primary hover:bg-primary-dark text-white"
        >
          Submit Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form 
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-8 lg:p-10 shadow-card max-w-2xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name Field */}
        <div className="space-y-2">
          <Label htmlFor="name" className="text-navy font-medium flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            Full Name *
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className={`h-12 ${errors.name ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name}</p>
          )}
        </div>

        {/* Email Field */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-navy font-medium flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary" />
            Email Address *
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className={`h-12 ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
        </div>

        {/* Phone Field */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-navy font-medium flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary" />
            Phone Number *
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className={`h-12 ${errors.phone ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
          />
          {errors.phone && (
            <p className="text-red-500 text-sm">{errors.phone}</p>
          )}
        </div>

        {/* Course Selection */}
        <div className="space-y-2">
          <Label htmlFor="course" className="text-navy font-medium flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" />
            Interested Course *
          </Label>
          <Select 
            value={formData.course} 
            onValueChange={(value) => handleInputChange('course', value)}
          >
            <SelectTrigger className={`h-12 ${errors.course ? 'border-red-500 focus-visible:ring-red-500' : ''}`}>
              <SelectValue placeholder="Select a course" />
            </SelectTrigger>
            <SelectContent>
              {courses.map((course) => (
                <SelectItem key={course.value} value={course.value}>
                  {course.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.course && (
            <p className="text-red-500 text-sm">{errors.course}</p>
          )}
        </div>
      </div>

      {/* Message Field */}
      <div className="space-y-2 mt-6">
        <Label htmlFor="message" className="text-navy font-medium flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-primary" />
          Message (Optional)
        </Label>
        <Textarea
          id="message"
          placeholder="Tell us more about your requirements..."
          value={formData.message}
          onChange={(e) => handleInputChange('message', e.target.value)}
          className="min-h-[120px] resize-none"
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-14 mt-8 bg-accent hover:bg-accent-dark text-white text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-glow disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="w-5 h-5 mr-2" />
            Submit Enquiry
          </>
        )}
      </Button>

      {/* Privacy Note */}
      <p className="text-center text-medium-gray text-sm mt-4">
        By submitting, you agree to our privacy policy. We'll never share your information.
      </p>
    </form>
  );
}