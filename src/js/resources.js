function initResources() {
    const resourcesList = document.getElementById('resources-list');
    const resourceInput = document.getElementById('resource-input');
    const addBtn = document.getElementById('add-resource');

    const savedResources = JSON.parse(localStorage.getItem('learningResources')) || [];
    renderResources(savedResources, resourcesList);

    addBtn.addEventListener('click', () => {
        if (resourceInput.value.trim()) {
            savedResources.push({ url: resourceInput.value, addedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) });
            localStorage.setItem('learningResources', JSON.stringify(savedResources));
            renderResources(savedResources, resourcesList);
            resourceInput.value = '';
        }
    });
}

function renderResources(resources, list) {
    list.innerHTML = '';
    resources.forEach((resource, index) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = resource.url;
        a.target = '_blank';
        a.textContent = resource.url;
        li.appendChild(a);
        li.appendChild(document.createTextNode(` (Added: ${resource.addedAt})`));
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => {
            savedResources.splice(index, 1);
            localStorage.setItem('learningResources', JSON.stringify(savedResources));
            renderResources(savedResources, list);
        });
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}

document.addEventListener('DOMContentLoaded', initResources);