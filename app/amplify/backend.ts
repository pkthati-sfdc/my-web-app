import { defineBackend } from '@aws-amplify/backend';
import { Function } from '@aws-amplify/backend';

const submitForm = new Function(this, 'submit-form', {
  entry: './functions/submit-form/handler.ts',
});

const backend = defineBackend({
  submitForm,
});

// Add API Gateway to expose the function
backend.submitForm.addHttpApi({
  path: '/api/submit-form',
  methods: ['POST', 'OPTIONS'],
});