let currentTab = 0;

function showTab(tabIndex) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach((tab, index) => {
        tab.classList.remove('active');
        if (index === tabIndex) {
            tab.classList.add('active');
        }
    });
    currentTab = tabIndex;
}

function nextTab() {
    if (currentTab < 4) {
        showTab(currentTab + 1);
    }
}

function previousTab() {
    if (currentTab > 0) {
        showTab(currentTab - 1);
    }
}

function addFamilyMember() {
    const familyMembersDiv = document.getElementById('familyMembers');
    const newMember = document.createElement('div');
    newMember.classList.add('family-member');
    newMember.innerHTML = `
        <label for="familyName">Nombre:</label>
        <input type="text" class="familyName">
        <label for="familyRelation">Parentesco:</label>
        <input type="text" class="familyRelation">
        <label for="familyAge">Edad:</label>
        <input type="number" class="familyAge">
    `;
    familyMembersDiv.appendChild(newMember);
}

function addHealthCondition() {
    const healthConditionsDiv = document.getElementById('healthConditions');
    const newCondition = document.createElement('div');
    newCondition.classList.add('health-condition');
    newCondition.innerHTML = `
        <label for="conditionName">Enfermedad:</label>
        <input type="text" class="conditionName">
        <label for="conditionDuration">Tiempo con la Enfermedad:</label>
        <input type="number" class="conditionDuration">
    `;
    healthConditionsDiv.appendChild(newCondition);
}

function addHospitalization() {
    const hospitalizationsDiv = document.getElementById('hospitalizations');
    const newHospitalization = document.createElement('div');
    newHospitalization.classList.add('hospitalization');
    newHospitalization.innerHTML = `
        <label for="hospitalizationDate">Fecha:</label>
        <input type="date" class="hospitalizationDate">
        <label for="hospitalName">Centro Médico:</label>
        <input type="text" class="hospitalName">
        <label for="diagnosis">Diagnóstico:</label>
        <input type="text" class="diagnosis">
    `;
    hospitalizationsDiv.appendChild(newHospitalization);
}

function submitForm(event) {
    event.preventDefault();

    const formData = {
        personalInfo: {
            name: document.getElementById('name').value,
            dob: document.getElementById('dob').value
        },
        familyMembers: [],
        healthConditions: [],
        hospitalizations: []
    };

    // familiares
    document.querySelectorAll('.family-member').forEach(member => {
        formData.familyMembers.push({
            name: member.querySelector('.familyName').value,
            relation: member.querySelector('.familyRelation').value,
            age: member.querySelector('.familyAge').value
        });
    });

    // condiciones de salud
    document.querySelectorAll('.health-condition').forEach(condition => {
        formData.healthConditions.push({
            disease: condition.querySelector('.conditionName').value,
            duration: condition.querySelector('.conditionDuration').value
        });
    });

    // internamientos
    document.querySelectorAll('.hospitalization').forEach(hospitalization => {
        formData.hospitalizations.push({
            date: hospitalization.querySelector('.hospitalizationDate').value,
            hospital: hospitalization.querySelector('.hospitalName').value,
            diagnosis: hospitalization.querySelector('.diagnosis').value
        });
    });

    // Mostrando los datos
    const summary = document.getElementById('summary');
    summary.textContent = JSON.stringify(formData, null, 2);
    showTab(4);  
    alert('Formulario grabado con éxito!');
}