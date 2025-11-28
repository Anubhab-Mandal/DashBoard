const toggleButton=document.getElementById('toggle-btn')
const sidebar=document.getElementById('sidebar')

function toggleSidebar(){
    sidebar.classList.toggle('close');
    sidebar.classList.toggle('show');

    //   if (sidebar.classList.contains('show')) {
    //     sidebar.classList.toggle('close');
    // } else {
    //     sidebar.classList.toggle('show');
    // }

    toggleButton.classList.toggle('rotate');

    closeAllSubMenus()
}


function toggleSubmenu(button){
    if(!button.nextElementSibling.classList.contains('show')){
    closeAllSubMenus()
    }
    button.nextElementSibling.classList.toggle('show');
    button.classList.toggle('rotate');
}




function closeAllSubMenus(){
    Array.from(sidebar.getElementsByClassName('show')).forEach(ul => {
        ul.classList.remove('show')
        ul.previousElementSibling.classList.remove('rotate')
    })
}





function NotAvailable(){
    alert("Sorry, this page is currently not available");
}


function cnfrm() {
    const answer = confirm("Are you sure you want to logout?");
    if (answer) {
        window.location.href = './login.html'; 
    } else {
        // Do nothing, stay on the page
    }
}