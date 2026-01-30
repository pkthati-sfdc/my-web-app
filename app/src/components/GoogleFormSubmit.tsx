import { useRef } from 'react';

interface GoogleFormSubmitProps {
  formData: {
    name: string;
    email: string;
    phone: string;
    course: string;
    message: string;
  };
  onSubmit: () => void;
}

export default function GoogleFormSubmit({ formData, onSubmit }: GoogleFormSubmitProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleSubmit = () => {
    if (formRef.current) {
      formRef.current.submit();
      onSubmit();
    }
  };

  return (
    <>
      {/* Hidden iframe to capture form submission */}
      <iframe
        ref={iframeRef}
        name="hidden_iframe"
        style={{ display: 'none' }}
        onLoad={() => {
          // Form submitted successfully
          console.log('Form submitted to Google Sheets');
        }}
      />
      
      {/* Hidden form that submits to Google Forms */}
      <form
        ref={formRef}
        action="https://docs.google.com/forms/d/e/1FAIpQLSfnOlau9aa6mwjCf1Q94itzqrzb5Uw0SGkglTlj9ZR9VqyyZw/formResponse"
        method="POST"
        target="hidden_iframe"
        style={{ display: 'none' }}
      >
        <input type="hidden" name="entry.1022036005" value={formData.name} />
        <input type="hidden" name="entry.1296885950" value={formData.email} />
        <input type="hidden" name="entry.208391542" value={formData.phone} />
        <input type="hidden" name="entry.514281279" value={formData.course} />
        <input type="hidden" name="entry.497267600" value={formData.message} />
      </form>
      
      {/* Trigger button (you can call handleSubmit from parent) */}
      <button type="button" onClick={handleSubmit} style={{ display: 'none' }}>
        Submit to Google
      </button>
    </>
  );
}