// src/components/popup.js
export function popupTemplate({ name, description, image }) {
  return `
    <div class="w-64">
      ${image ? `<img src="${image}" alt="${name}" class="w-full h-32 object-cover rounded-t">` : ''}
      <div class="p-2">
        <h3 class="font-bold text-lg">${name}</h3>
        <p class="text-sm text-gray-600">${description}</p>
      </div>
    </div>`;
}