document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Form Validation ---
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        let isValid = true;

        if (name === "") {
            alert("Name is required");
            isValid = false;
        }

        if (!email.match(/\S+@\S+\.\S+/)) {
            alert("Please enter a valid email address");
            isValid = false;
        }

        if (isValid) {
            alert("Form submitted successfully!");
            contactForm.reset();
        }
    });

    // --- 2. Dynamic To-Do List ---
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    addTaskBtn.addEventListener('click', () => {
        const taskValue = taskInput.value.trim();

        if (taskValue !== "") {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${taskValue}</span>
                <button class="delete-btn">Remove</button>
            `;

            // Delete functionality
            li.querySelector('.delete-btn').addEventListener('click', () => {
                li.remove();
            });

            taskList.appendChild(li);
            taskInput.value = ""; // Clear input
        }
    });
});