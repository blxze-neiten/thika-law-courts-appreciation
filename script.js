function openGift(){

    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let box = document.getElementById("letter");

    if(name.trim()===""){
        alert("Please enter a name ⚖️");
        return;
    }

    if(role===""){
        alert("Please select a court division 🏛️");
        return;
    }

    document.getElementById("start").style.display="none";
    document.getElementById("main").classList.remove("hidden");

    let letter="";

    // ================= HIGH COURT =================
    if(role==="highcourt"){
        letter =
`TO: HIGH COURT OFFICIAL
DEAR ${name},

I would like to take this opportunity to sincerely appreciate you for the kindness, guidance and genuine support you have shown me during my attachment at Thika Law Courts.

Being part of the High Court environment has been an eye-opening and life-changing experience for me. I have learnt so much, not only from the tasks assigned to me, but also from the way you carry out your duties with such professionalism, integrity and dedication.

You have always taken time to explain procedures patiently, clarify areas I did not understand, and ensure that I grow both academically and morally. Your willingness to mentor me despite your busy schedule speaks volumes about the kind of person you are – a true professional and a friend.

You have taught me the importance of fairness, accuracy, confidentiality, and respect for justice. The lessons I have learnt from you will forever shape my career and my life.

Thank you for believing in me, for giving me responsibilities, for trusting me, and for encouraging me every step of the way.

You are not just a colleague, but a friend, a guide, and someone I will always look up to. I am truly grateful for everything.

May God bless you abundantly, grant you good health, wisdom, and strength as you continue to serve in the noble cause of delivering justice to all.

Thank you once again.

With deepest gratitude and respect,

Your Attachment Student & Friend
CEPHAS WILSON`;
    }

    // ================= CIVIL COURT =================
    else if(role==="civilcourt"){
        letter =
`TO: CIVIL COURT OFFICIAL
DEAR ${name},

I would like to take this opportunity to sincerely appreciate you for the kindness, guidance and genuine support you have shown me during my attachment at Thika Law Courts.

Being part of the Civil Court division has been an eye-opening and life-changing experience for me. I have learnt so much about civil case handling, dispute resolution processes, and documentation procedures. I have learnt not only from the tasks assigned to me, but also from the way you carry out your duties with such professionalism, integrity and dedication.

You have always taken time to explain procedures patiently, clarify areas I did not understand, and ensure that I grow both academically and morally. Your willingness to mentor me despite your busy schedule speaks volumes about the kind of person you are – a true professional and a friend.

You have taught me the importance of fairness, accuracy, confidentiality, and respect for justice. The lessons I have learnt from you will forever shape my career and my life.

Thank you for believing in me, for giving me responsibilities, for trusting me, and for encouraging me every step of the way.

You are not just a colleague, but a friend, a guide, and someone I will always look up to. I am truly grateful for everything.

May God bless you abundantly, grant you good health, wisdom, and strength as you continue to serve in the noble cause of delivering justice to all.

Thank you once again.

With deepest gratitude and respect,

Your Attachment Student & Friend
CEPHAS WILSON`;
    }

    // ================= PROBATE =================
    else if(role==="probate"){
        letter =
`TO: PROBATE COURT OFFICER
DEAR ${name},

I would like to take this opportunity to sincerely appreciate you for the kindness, guidance and genuine support you have shown me during my attachment at Thika Law Courts.

Being part of the Probate Court has been an eye-opening and life-changing experience for me. I have learnt so much about succession cases, estate administration, and legal documentation processes. I have learnt not only from the tasks assigned to me, but also from the way you carry out your duties with such professionalism, integrity and dedication.

You have always taken time to explain procedures patiently, clarify areas I did not understand, and ensure that I grow both academically and morally. Your willingness to mentor me despite your busy schedule speaks volumes about the kind of person you are – a true professional and a friend.

You have taught me the importance of fairness, accuracy, confidentiality, and respect for justice. The lessons I have learnt from you will forever shape my career and my life.

Thank you for believing in me, for giving me responsibilities, for trusting me, and for encouraging me every step of the way.

You are not just a colleague, but a friend, a guide, and someone I will always look up to. I am truly grateful for everything.

May God bless you abundantly, grant you good health, wisdom, and strength as you continue to serve in the noble cause of delivering justice to all.

Thank you once again.

With deepest gratitude and respect,

Your Attachment Student & Friend
CEPHAS WILSON`;
    }

    // ================= CRIMINAL =================
    else if(role==="criminal"){
        letter =
`TO: CRIMINAL COURT OFFICIAL
DEAR ${name},

I would like to take this opportunity to sincerely appreciate you for the kindness, guidance and genuine support you have shown me during my attachment at Thika Law Courts.

Being part of the Criminal Court has been an eye-opening and life-changing experience for me. I have learnt so much about criminal case procedures, evidence handling, and court documentation. I have learnt not only from the tasks assigned to me, but also from the way you carry out your duties with such professionalism, integrity and dedication.

You have always taken time to explain procedures patiently, clarify areas I did not understand, and ensure that I grow both academically and morally. Your willingness to mentor me despite your busy schedule speaks volumes about the kind of person you are – a true professional and a friend.

You have taught me the importance of fairness, accuracy, confidentiality, and respect for justice. The lessons I have learnt from you will forever shape my career and my life.

Thank you for believing in me, for giving me responsibilities, for trusting me, and for encouraging me every step of the way.

You are not just a colleague, but a friend, a guide, and someone I will always look up to. I am truly grateful for everything.

May God bless you abundantly, grant you good health, wisdom, and strength as you continue to serve in the noble cause of delivering justice to all.

Thank you once again.

With deepest gratitude and respect,

Your Attachment Student & Friend
CEPHAS WILSON`;
    }

    // ================= SMALL CLAIMS =================
    else if(role==="smallclaims"){
        letter =
`TO: SMALL CLAIMS COURT OFFICER
DEAR ${name},

I would like to take this opportunity to sincerely appreciate you for the kindness, guidance and genuine support you have shown me during my attachment at Thika Law Courts.

Being part of the Small Claims Court has been an eye-opening and life-changing experience for me. I have learnt so much about how minor disputes are resolved quickly, fairly, and efficiently. I have learnt not only from the tasks assigned to me, but also from the way you carry out your duties with such professionalism, integrity and dedication.

You have always taken time to explain procedures patiently, clarify areas I did not understand, and ensure that I grow both academically and morally. Your willingness to mentor me despite your busy schedule speaks volumes about the kind of person you are – a true professional and a friend.

You have taught me the importance of fairness, accuracy, confidentiality, and respect for justice. The lessons I have learnt from you will forever shape my career and my life.

Thank you for believing in me, for giving me responsibilities, for trusting me, and for encouraging me every step of the way.

You are not just a colleague, but a friend, a guide, and someone I will always look up to. I am truly grateful for everything.

May God bless you abundantly, grant you good health, wisdom, and strength as you continue to serve in the noble cause of delivering justice to all.

Thank you once again.

With deepest gratitude and respect,

Your Attachment Student & Friend
CEPHAS WILSON`;
    }

    // ================= CUSTOMER CARE =================
    else if(role==="customercare"){
        letter =
`TO: CUSTOMER CARE OFFICER
DEAR ${name},

I would like to take this opportunity to sincerely appreciate you for the kindness, guidance and genuine support you have shown me during my attachment at Thika Law Courts.

Being part of the Customer Care Desk has been an eye-opening and life-changing experience for me. I have learnt so much about handling public inquiries, assisting clients, and managing communication within the Judiciary. I have learnt not only from the tasks assigned to me, but also from the way you carry out your duties with such professionalism, integrity and dedication.

You have always taken time to explain procedures patiently, clarify areas I did not understand, and ensure that I grow both academically and morally. Your willingness to mentor me despite your busy schedule speaks volumes about the kind of person you are – a true professional and a friend.

You have taught me the importance of fairness, accuracy, confidentiality, and respect for justice. The lessons I have learnt from you will forever shape my career and my life.

Thank you for believing in me, for giving me responsibilities, for trusting me, and for encouraging me every step of the way.

You are not just a colleague, but a friend, a guide, and someone I will always look up to. I am truly grateful for everything.

May God bless you abundantly, grant you good health, wisdom, and strength as you continue to serve in the noble cause of delivering justice to all.

Thank you once again.

With deepest gratitude and respect,

Your Attachment Student & Friend
CEPHAS WILSON`;
    }

    // ================= ICT OFFICER =================
    else if(role==="ict"){
        letter =
`TO: ICT OFFICER
DEAR ${name},

I would like to take this opportunity to sincerely appreciate you for the kindness, guidance and genuine support you have shown me during my attachment at Thika Law Courts.

Being part of the ICT department has been an eye-opening and life-changing experience for me. I have learnt so much about the role of technology in modern justice delivery, maintaining digital records, networks, and courtroom equipment. I have learnt not only from the tasks assigned to me, but also from the way you carry out your duties with such professionalism, integrity and dedication.

You have always taken time to explain procedures patiently, clarify areas I did not understand, and ensure that I grow both academically and morally. Your willingness to mentor me despite your busy schedule speaks volumes about the kind of person you are – a true professional and a friend.

You have taught me the importance of fairness, accuracy, confidentiality, and respect for justice. The lessons I have learnt from you will forever shape my career and my life.

Thank you for believing in me, for giving me responsibilities, for trusting me, and for encouraging me every step of the way.

You are not just a colleague, but a friend, a guide, and someone I will always look up to. I am truly grateful for everything.

May God bless you abundantly, grant you good health, wisdom, and strength as you continue to serve in the noble cause of delivering justice to all.

Thank you once again.

With deepest gratitude and respect,

Your Attachment Student & Friend
CEPHAS WILSON`;
    }

    // ================= ATTACHEE =================
    else if(role==="attachee"){
        letter =
`TO: FELLOW ATTACHEE
DEAR ${name},

I would like to take this opportunity to sincerely appreciate you for the kindness, support and genuine friendship you have shown me during our attachment at Thika Law Courts.

Going through this attachment journey together has been an eye-opening and life-changing experience for me. We supported each other in learning court procedures and adapting to the Judiciary environment. I have learnt not only from the tasks we shared, but also from the way you carried yourself with such dedication and positivity.

You have always taken time to explain things patiently, clarify areas I did not understand, and ensure that we both grow academically and morally. Your willingness to help me despite your own busy schedule speaks volumes about the kind of person you are – a true friend and professional.

You have taught me the importance of teamwork, fairness, and respect for justice. The lessons I have learnt from you will forever shape my career and my life.

Thank you for believing in me, for sharing responsibilities, for trusting me, and for encouraging me every step of the way.

You are not just a fellow attachee, but a friend, a guide, and someone I will always look up to. I am truly grateful for everything.

May God bless you abundantly, grant you good health, wisdom, and strength as you continue to pursue your dreams.

Thank you once again.

With deepest gratitude and respect,

Your Attachment Student & Friend
CEPHAS WILSON`;
    }

    // ================= INTERN =================
    else if(role==="intern"){
        letter =
`TO: INTERN
DEAR ${name},

I would like to take this opportunity to sincerely appreciate you for the kindness, support and genuine cooperation you have shown me during our attachment at Thika Law Courts.

Working together during this attachment has been an eye-opening and life-changing experience for me. We made tasks easier and more productive through our teamwork. I have learnt not only from the duties we shared, but also from the way you carried yourself with such dedication and positivity.

You have always taken time to explain things patiently, clarify areas I did not understand, and ensure that we both grow academically and morally. Your willingness to help me despite your own busy schedule speaks volumes about the kind of person you are – a true friend and professional.

You have taught me the importance of teamwork, fairness, and respect for justice. The lessons I have learnt from you will forever shape my career and my life.

Thank you for believing in me, for sharing responsibilities, for trusting me, and for encouraging me every step of the way.

You are not just an intern colleague, but a friend, a guide, and someone I will always look up to. I am truly grateful for everything.

May God bless you abundantly, grant you good health, wisdom, and strength as you continue to pursue your dreams.

Thank you once again.

With deepest gratitude and respect,

Your Attachment Student & Friend
CEPHAS WILSON`;
    }

    // ================= STAFF =================
    else if(role==="staff"){
        letter =
`TO: JUDICIARY STAFF
DEAR ${name},

I would like to take this opportunity to sincerely appreciate you for the kindness, guidance and genuine support you have shown me during my attachment at Thika Law Courts.

Being around you during my attachment has been an eye-opening and life-changing experience for me. Your kindness and guidance made my experience smooth and educational. I have learnt not only from the tasks I observed, but also from the way you carry out your duties with such professionalism, integrity and dedication.

You have always taken time to explain procedures patiently, clarify areas I did not understand, and ensure that I grow both academically and morally. Your willingness to mentor me despite your busy schedule speaks volumes about the kind of person you are – a true professional and a friend.

You have taught me the importance of fairness, accuracy, confidentiality, and respect for justice. The lessons I have learnt from you will forever shape my career and my life.

Thank you for believing in me, for giving me responsibilities, for trusting me, and for encouraging me every step of the way.

You are not just a staff member, but a friend, a guide, and someone I will always look up to. I am truly grateful for everything.

May God bless you abundantly, grant you good health, wisdom, and strength as you continue to serve in the noble cause of delivering justice to all.

Thank you once again.

With deepest gratitude and respect,

Your Attachment Student & Friend
CEPHAS WILSON`;
    }

    typeWriter(box, letter, 15);
    startHearts();

    let music = document.getElementById("bgMusic");
    music.volume = 0.4;
    music.play().catch(() => {
        // Autoplay blocked by browser — silent fail
    });
}

/* TYPEWRITER */
function typeWriter(el, text, speed){
    let i=0;
    el.innerHTML="";
    function typing(){
        if(i<text.length){
            el.innerHTML+=text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

/* HEARTS */
function startHearts(){
    setInterval(()=>{
        let h=document.createElement("div");
        h.innerHTML="💖";
        h.classList.add("heart");
        h.style.left=Math.random()*100+"vw";
        document.body.appendChild(h);
        setTimeout(()=>h.remove(),5000);
    },300);
}