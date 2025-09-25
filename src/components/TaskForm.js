// Reusable TaskForm component
function validateTaskForm(form) {
    if (!form.title.value.trim()) {
        alert('Title is required');
        return false;
    }
    return true;
}

console.log('TaskForm component loaded');