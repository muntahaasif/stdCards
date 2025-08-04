const students = [
    {
        name: "Muntaha Asif",
        age: 19,
        batch: "Batch 16",
        course: "Web Development",
        timing: "9:00 AM - 11:00 PM",
        email: "muntahaasif780@gmail.com",
        img: "https://i.pinimg.com/736x/13/ee/4e/13ee4e30e180683a511aa58443123ca9.jpg"
    },
    {
        name: "Inza Sanam",
        email: "inzasanam123@email.com",
        age: 18,
        course: "web Development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmJm6sCu_lPY4AD2OC0ziWpTNhR1wvduj2VXhCh0KKY5WheEnS_gln1F2jPBnpgdrgq8o&usqp=CAU"
    },
    {
        name: "Rubab Khan",
        email: "rubabkhan456@email.com",
        age: 21,
        course: "App Development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/1200x/07/61/1b/07611b1907b60705bb35784c0a569899.jpg"
    },
    {
        name: "Zubi Khan",
        email: "zulaikha87@email.com",
        age: 23,
        course: "Web development",
        timing: "9:00 AM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/e9/9b/fb/e99bfb2898f6597c849decc2a6b49f10.jpg"
    },
    {
        name: "Syeda Maham",
        email: "syedamaham65@email.com",
        age: 21,
        course: "Web Development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/ed/61/f1/ed61f1bf7849e2f3c70a16d2c0053730.jpg"
    },
    {
        name: "Ayesha asghar",
        email: "ayeshaasghar78@email.com",
        age: 19,
        course: "Web Development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/c8/d7/7b/c8d77b2e3b3cf99d8376163e37eba2bd.jpg"
    },
    {
        name: "Tehreem khan",
        email: "bilal.hussain@email.com",
        age: 22,
        course: "Web development",
        timing: "9:00 AM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/8b/1c/48/8b1c48041e8b721e922dde058b491ca5.jpg"
    },
    {
        name: "Hina Sheikh",
        email: "hinasheikh@email.com",
        age: 23,
        course: "Web Development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/66/8b/6d/668b6d9a1f3630a58f23c4d0a0c9f750.jpg"
    },
    {
        name: "Zainab Abbas",
        email: "zainababbas@email.com",
        age: 20,
        course: "Web Development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/a8/e5/92/a8e592c915c94a3a25138afc36fda2a9.jpg"
    },
    {
        name: "Mehwish Iqbal",
        email: "mehwishiqbal@email.com",
        age: 24,
        course: "Web Development",
        timing: "9:00 AM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/b2/4e/02/b24e0226c493dc8a26b4ae83d371d96b.jpg"
    },
    {
        name: "Fizza Farooq",
        email: "fizzafarooq34@email.com",
        age: 21,
        course: "Web Development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/63/8c/8c/638c8c3caab4769ebb11aca9db7c0b6f.jpg"
    },
    {
        name: "Rabia Aslam",
        email: "rabiaaslam@email.com",
        age: 22,
        course: "Web Development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/7a/9d/84/7a9d84ac629e2329397d2c4b80d413be.jpg"
    },
    {
        name: "Irma Qureshi",
        email: "irmaqureshi234@email.com",
        age: 16,
        course: "Web Development",
        timing: "9:00 AM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/1200x/d8/48/61/d848618bf8bad34537e4f5cf2d4c587b.jpg"
    },
    {
        name: "Sadia Javed",
        email: "sadiajaved55@email.com",
        age: 24,
        course: "web Development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/35/0b/6d/350b6d5c92e64ba50986535dd1f522f3.jpg"
    },
    {
        name: "Amna Asghar",
        email: "amnaasghar@email.com",
        age: 21,
        course: "Web development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/0b/a3/39/0ba339b4471e0f83d98bbce019db8851.jpg"
    },
    {
        name: "Nida khan",
        email: "nidakhan@email.com",
        age: 20,
        course: "Web Development",
        timing: "9:00 AM - 12:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/83/0a/a2/830aa290c38177b06b822d45cdd632e0.jpg"
    },
    {
        name: "iqra khan",
        email: "iqrakhan99@email.com",
        age: 23,
        course: "Web Development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/68/55/f7/6855f786340535fb5fa18a6cb29b189b.jpg"
    },
    {
        name: "Zunaira Mehmood",
        email: "zunairamehmood78@email.com",
        age: 19,
        course: "web Development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/de/64/42/de64425929bc86cc94a37ea3209d8023.jpg"
    },
    {
        name: "Nasira khan",
        email: "nasirakhan88@email.com",
        age: 23,
        course: "Web development",
        timing: "9:00 AM - 12:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/e1/1c/0f/e11c0f3c15e374e85365ca81b1d4f3ea.jpg"
    },
    {
        name: "Ishrat Siddiqui",
        email: "ishratsiddiqui33@email.com",
        age: 23,
        course: "Web development",
        timing: "9:00 PM - 11:00 PM",
        batch: "Batch 16",
        img: "https://i.pinimg.com/736x/b6/ad/c2/b6adc21cec110978accdfc7858dd7d52.jpg"
    }
];

function renderCards(filteredStudents) {
    const container = document.getElementById('studentCards');
    container.innerHTML = '';
    filteredStudents.forEach(student => {
        const card = document.createElement('div');
        card.className = 'student-card';
        card.innerHTML = `
            <img src="${student.img}" alt="${student.name}" class="student-img" />
            <div class="student-info">
                <p class="student-name">${student.name}</p>
                <p>Email: ${student.email}</p>
                <p>Age: ${student.age}</p>
                <p>Course: ${student.course}</p>
                <p>Timing: ${student.timing}</p>
                <p>Batch: ${student.batch}</p>
            </div>
            <button class="submit-btn">Submit</button>
        `;
        card.querySelector('.submit-btn').addEventListener('click', () => {
            alert(`Submitted for ${student.name}`);
        });
        container.appendChild(card);
    });
}

document.getElementById('searchBar').addEventListener('input', function () {
    const query = this.value.trim().toLowerCase();
    if (query === '') {
        renderCards(students);
    } else {
        const filtered = students.filter(s => s.name.toLowerCase().includes(query));
        renderCards(filtered);
    }
});
renderCards(students);

window.onload = function() {
    alert("Welcome to Student Profiles! \n\nSearch any student by their names.");
}