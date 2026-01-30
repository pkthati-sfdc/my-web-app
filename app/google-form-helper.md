# Google Form Integration Helper

## EASY METHOD - Use Browser Console:

1. **Visit your Google Form**: https://docs.google.com/forms/d/e/1FAIpQLSfnOlau9aa6mwjCf1Q94itzqrzb5Uw0SGkglTlj9ZR9VqyyZw/viewform

2. **Open browser dev tools** (F12 or right-click → Inspect)

3. **Go to Console tab**

4. **Copy and paste the code from `get-form-entries.js`** and press Enter

5. **The console will show you all entry IDs with their field names**

## MANUAL METHOD - Fill and Submit:

1. **Go to your form and fill it out completely**
2. **Open dev tools (F12) and go to Network tab**
3. **Click Submit**
4. **Look for the POST request to `formResponse`**
5. **Click on it and check the Form Data section**

## UPDATE YOUR CODE:

Once you have the entry IDs, replace these lines in `EnquiryForm.tsx`:

```typescript
// Replace these placeholder entry IDs with your actual ones:
googleFormData.append('entry.1234567890', formData.name); // Name field
googleFormData.append('entry.0987654321', formData.email); // Email field  
googleFormData.append('entry.1122334455', formData.phone); // Phone field
googleFormData.append('entry.5566778899', formData.course); // Course field
googleFormData.append('entry.9988776655', formData.message); // Message field
```

## EXAMPLE:
If your console shows:
- Full Name: entry.123456789
- Email: entry.987654321
- Phone: entry.555666777

Then update the code to:
```typescript
googleFormData.append('entry.123456789', formData.name);
googleFormData.append('entry.987654321', formData.email);
googleFormData.append('entry.555666777', formData.phone);
```