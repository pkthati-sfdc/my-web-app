// Run this in your browser console on the Google Form page
// https://docs.google.com/forms/d/e/1FAIpQLSfnOlau9aa6mwjCf1Q94itzqrzb5Uw0SGkglTlj9ZR9VqyyZw/viewform

console.log('=== Google Form Entry IDs ===');

// Method 1: Find all input elements with entry names
const inputs = document.querySelectorAll('input[name^="entry."], textarea[name^="entry."], select[name^="entry."]');
inputs.forEach((input, index) => {
  const label = input.closest('[data-params]')?.querySelector('[data-value]')?.textContent || 
                input.closest('.freebirdFormviewerViewItemsItemItem')?.querySelector('.freebirdFormviewerViewItemsItemItemTitle')?.textContent ||
                `Field ${index + 1}`;
  console.log(`${label.trim()}: ${input.name}`);
});

// Method 2: Look in the page source for entry patterns
const pageSource = document.documentElement.outerHTML;
const entryMatches = pageSource.match(/entry\.\d+/g);
if (entryMatches) {
  console.log('\n=== All Entry IDs found ===');
  [...new Set(entryMatches)].forEach(entry => console.log(entry));
}

console.log('\n=== Copy the entry IDs above and update your React code ===');