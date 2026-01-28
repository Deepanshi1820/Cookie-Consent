
let consentkey = 'my_cookie_preference';
let cookie = document.querySelector(".cookie");
let acceptCookie = document.querySelector(".accept");
let rejectCookie = document.querySelector(".reject");


function userConsent(){

    return localStorage.getItem(consentkey) != 'consent_given' ;
}

function accept(){
     localStorage.setItem(consentkey,'consent_given');
     cookie.classList.remove('show');
}

function reject(){
    localStorage.setItem(consentkey,'noconsent_given');
    cookie.classList.remove('show');
}

globalThis.addEventListener('DOMContentLoaded', () =>{
    
  if(userConsent()){
        cookie.classList.add('show');
  };

   acceptCookie.addEventListener('click',accept);
   rejectCookie.addEventListener('click',reject);


});



