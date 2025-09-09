
const projects=[
 {title:"Transformation digitale des municipalités",desc:"Participation au projet ACDICTO (22 localités, Afrique centrale).",tags:["Digital","Projet"]},
 {title:"Francophonie et leadership jeune",desc:"Coordination d’activités en tant que Jeune Ambassadrice Francophone.",tags:["Francophonie","Leadership"]},
 {title:"Entrepreneuriat beauté",desc:"Lancement d’une marque de perruques naturelles et d’un projet Beauty Express.",tags:["Beauté","Business"]},
 {title:"E-book perruques",desc:"Création d’un guide digital pour aider les femmes à entreprendre sans budget.",tags:["Digital","Éducation"]},
 {title:"Projet Yaourt local",desc:"Étude de marché et business plan pour une marque alimentaire locale.",tags:["Agroalimentaire","Innovation"]},
];
const container=document.getElementById('projectsContainer');
if(container){
  projects.forEach(p=>{
    const card=document.createElement('div');
    card.className='card';
    card.innerHTML=`<h3>${p.title}</h3><p>${p.desc}</p><p>${p.tags.map(t=>"<span class='badge'>"+t+"</span>").join(' ')}</p>`;
    container.appendChild(card);
  });
}

const form=document.getElementById('contactForm');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    let valid=true;
    const name=document.getElementById('name');
    const email=document.getElementById('email');
    const message=document.getElementById('message');
    const nameError=document.getElementById('nameError');
    const emailError=document.getElementById('emailError');
    const messageError=document.getElementById('messageError');
    const result=document.getElementById('formResult');
    [nameError,emailError,messageError,result].forEach(el=>el.textContent='');

    if(!name.value.trim()){nameError.textContent="Veuillez entrer votre nom.";valid=false;}
    if(!email.value.trim()||!/.+@.+\..+/.test(email.value)){emailError.textContent="Veuillez entrer un email valide.";valid=false;}
    if(!message.value.trim()){messageError.textContent="Veuillez entrer un message.";valid=false;}

    if(valid){result.textContent="Message envoyé avec succès !";result.className="success";form.reset();}
  });
}
