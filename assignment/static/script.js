const tbody = document.querySelector("#patientTable tbody");

function registerPatient(){

    const id=document.getElementById("patientId").value;
    const name=document.getElementById("patientName").value;
    const age=document.getElementById("age").value;
    const gender=document.querySelector('input[name="gender"]:checked').value;
    const department=document.getElementById("department").value;
    const symptoms=document.getElementById("symptoms").value;

    if(id=="" || name=="" || age==""){
        alert("Please fill all required fields.");
        return;
    }

    const row=tbody.insertRow();

    row.innerHTML=`
        <td><input type="radio" name="selected"></td>
        <td>${id}</td>
        <td>${name}</td>
        <td>${age}</td>
        <td>${gender}</td>
        <td>${department}</td>
        <td>${symptoms}</td>
    `;

    document.getElementById("patientId").value="";
    document.getElementById("patientName").value="";
    document.getElementById("age").value="";
    document.getElementById("symptoms").value="";
}

function deletePatient(){

    const selected=document.querySelector('input[name="selected"]:checked');

    if(!selected){
        alert("Select a patient to delete.");
        return;
    }

    selected.closest("tr").remove();
}

function viewPatients(){

    if(tbody.rows.length===0){
        alert("No patients registered.");
    }
    else{
        alert("Patient records are shown below.");
    }
}