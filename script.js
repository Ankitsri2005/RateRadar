document
.getElementById("scanNow")
.addEventListener("click", () => {

    document
    .getElementById("scanner")
    .scrollIntoView({

        behavior:"smooth"

    });

});


const navbar =
document.querySelector("nav");

window.addEventListener("scroll", () => {

    if(window.scrollY > 40){

        navbar.style.background =
        "rgba(8,8,8,0.88)";

        navbar.style.backdropFilter =
        "blur(18px)";

        navbar.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.35)";

    }

    else{

        navbar.style.background =
        "rgba(8,8,8,0.65)";

        navbar.style.boxShadow =
        "none";

    }

});


const scanTabs =
document.querySelectorAll(
    ".scan-tab"
);

const scanContents =
document.querySelectorAll(
    ".scan-content"
);

scanTabs.forEach(tab => {

    tab.addEventListener(
        "click",
        () => {

            scanTabs.forEach(btn => {

                btn.classList.remove(
                    "active-tab"
                );

            });

            scanContents.forEach(content => {

                content.classList.remove(
                    "active-content"
                );

            });

            tab.classList.add(
                "active-tab"
            );

            document
            .getElementById(
                tab.dataset.target
            )
            .classList.add(
                "active-content"
            );

        }
    );

});


const imageUpload =
document.getElementById(
    "imageUpload"
);

if(imageUpload){

    imageUpload.addEventListener(
        "change",
        () => {

            const file =
            imageUpload.files[0];

            if(file){

                showNotification(
                    file.name +
                    " uploaded successfully"
                );

            }

        }
    );

}


const analyzeBtn =
document.getElementById(
    "analyzeBtn"
);

analyzeBtn.addEventListener(
    "click",
    analyzeLoan
);

function analyzeLoan(){

    /* DISABLE BUTTON */
    analyzeBtn.disabled = true;
    analyzeBtn.style.opacity = "0.6";
    analyzeBtn.style.cursor = "not-allowed";

    const text =
    document
    .getElementById(
        "loanText"
    )
    .value
    .toLowerCase();

    const urlInput =
    document
    .getElementById(
        "urlInput"
    )
    .value
    .toLowerCase();

    const loader =
    document.querySelector(
        ".loader"
    );

    const loaderBar =
    document.querySelector(
        ".loader-bar"
    );

    /* SHOW LOADER */

    loader.style.display =
    "block";

    loaderBar.style.width =
    "0%";

    let width = 0;

    const interval =
    setInterval(() => {

        width += 5;

        loaderBar.style.width =
        width + "%";

        if(width >= 100){

            clearInterval(interval);

        }

    },100);

    /* RESET */

    document.getElementById(
        "riskLevel"
    ).innerText =

    "ANALYZING...";

    document.getElementById(
        "fees"
    ).innerText = "--";

    document.getElementById(
        "processing"
    ).innerText = "--";

    document.getElementById(
        "insurance"
    ).innerText = "--";

    document.getElementById(
        "eir"
    ).innerText = "--";

    document.getElementById(
        "explanationText"
    ).innerText =

    "Scanning hidden charges and BNPL disclosures...";

    /* AI SIMULATION */

    setTimeout(() => {

        loader.style.display =
        "none";

        let risk =
        "FAIR";

        let score =
        "12%";

        let fees =
        "₹0";

        let processing =
        "₹0";

        let insurance =
        "₹0";

        let explanation =
        "This BNPL offer appears transparent.";

        let riskColor =
        "#22C55E";

        /* PREDATORY */

        if(

            text.includes("processing fee") ||
            text.includes("insurance") ||
            text.includes("late fee") ||
            text.includes("penalty") ||
            text.includes("0% emi") ||
            text.includes("auto debit") ||
            text.includes("bounce charge") ||
            text.includes("convenience fee") ||
            urlInput.includes("emi")

        ){

            risk =
            "PREDATORY";

            score =
            "78%";

            fees =
            "₹2,499";

            processing =
            "₹899";

            insurance =
            "₹599";

            riskColor =
            "#FF2D2D";

            explanation =
            "This BNPL offer hides multiple charges behind a fake 0% EMI claim. Processing fees, insurance add-ons, and penalty clauses significantly increase the real effective interest rate.";

        }

        /* CAUTION */

        else if(

            text.includes("loan") ||
            text.includes("emi") ||
            text.includes("interest")

        ){

            risk =
            "CAUTION";

            score =
            "42%";

            fees =
            "₹999";

            processing =
            "₹399";

            insurance =
            "₹0";

            riskColor =
            "#FACC15";

            explanation =
            "This offer contains unclear repayment disclosures and moderate hidden charges.";

        }

        /* APPLY RESULTS */

        document.getElementById(
            "riskLevel"
        ).innerText = risk;

        document.getElementById(
            "riskLevel"
        ).style.color = riskColor;

        document.getElementById(
            "scoreCircle"
        ).innerText = score;

        document.getElementById(
            "scoreCircle"
        ).style.borderColor = riskColor;

        document.getElementById(
            "fees"
        ).innerText = fees;

        document.getElementById(
            "processing"
        ).innerText = processing;

        document.getElementById(
            "insurance"
        ).innerText = insurance;

        document.getElementById(
            "eir"
        ).innerText = score;

        document.getElementById(
            "explanationText"
        ).innerText = explanation;

        /* SHOW RESULT BOX */
        const resultBox = document.querySelector(".result-box");
        if (resultBox) {
            resultBox.style.display = "block";
        }

        /* RESULT ANIMATION */

        gsap.from(
            ".result-box",
            {

                opacity:0,
                y:40,
                duration:0.8

            }
        );

        /* RE-ENABLE BUTTON */
        analyzeBtn.disabled = false;
        analyzeBtn.style.opacity = "1";
        analyzeBtn.style.cursor = "pointer";

        showNotification(
            "AI Analysis Completed"
        );

    },2500);

}


const supportBtn =
document.getElementById(
    "supportBtn"
);

const supportPanel =
document.getElementById(
    "supportPanel"
);

const closeSupport =
document.getElementById(
    "closeSupport"
);

supportBtn.addEventListener(
    "click",
    () => {

        supportPanel.style.display =
        "flex";

        gsap.from(
            ".support-panel",
            {

                opacity:0,
                y:30,
                duration:0.4

            }
        );

    }
);

closeSupport.addEventListener(
    "click",
    () => {

        supportPanel.style.display =
        "none";

    }
);


const sendMessage =
document.getElementById(
    "sendMessage"
);

sendMessage.addEventListener(
    "click",
    sendChat
);

const chatInput =
document.getElementById(
    "chatInput"
);

if(chatInput){

    chatInput.addEventListener(
        "keypress",
        (e) => {

            if(e.key === "Enter"){

                sendChat();

            }

        }
    );

}

function sendChat(){

    const input =
    document.getElementById(
        "chatInput"
    );

    const message =
    input.value.trim();

    if(message === "") return;

    const chatBox =
    document.getElementById(
        "chatBox"
    );

    /* USER MESSAGE */

    const userDiv =
    document.createElement(
        "div"
    );

    userDiv.classList.add(
        "user-message"
    );

    userDiv.innerText =
    message;

    chatBox.appendChild(
        userDiv
    );

    input.value = "";

    chatBox.scrollTop =
    chatBox.scrollHeight;

    /* BOT RESPONSE */

    setTimeout(() => {

        const botDiv =
        document.createElement(
            "div"
        );

        botDiv.classList.add(
            "bot-message"
        );

        let reply =
        "Our support team will review your issue shortly.";

        if(
            message.toLowerCase()
            .includes("scam")
        ){

            reply =
            "Please immediately report suspicious BNPL apps through the RBI Complaint Portal.";

        }

        else if(
            message.toLowerCase()
            .includes("emi")
        ){

            reply =
            "Hidden EMI charges often include insurance and processing fees.";

        }

        else if(
            message.toLowerCase()
            .includes("rbi")
        ){

            reply =
            "RBI requires lenders to clearly disclose all interest rates and loan charges.";

        }

        botDiv.innerText =
        reply;

        chatBox.appendChild(
            botDiv
        );

        chatBox.scrollTop =
        chatBox.scrollHeight;

    },1000);

}


const quickOptions =
document.querySelectorAll(
    ".quick-option"
);

quickOptions.forEach(option => {

    option.addEventListener(
        "click",
        () => {

            const chatInput =
            document.getElementById(
                "chatInput"
            );

            if(chatInput){

                chatInput.value =
                option.innerText.trim();

                sendChat();

            }

        }
    );

});


const submitComplaint =
document.getElementById(
    "submitComplaint"
);

submitComplaint.addEventListener(
    "click",
    submitForm
);

function submitForm(){

    const userName =
    document.getElementById(
        "userName"
    ).value.trim();

    const appName =
    document.getElementById(
        "appName"
    ).value.trim();

    const issueType =
    document.getElementById(
        "issueType"
    ).value;

    const complaintText =
    document.getElementById(
        "complaintText"
    ).value.trim();

    if(

        userName === "" ||
        appName === "" ||
        complaintText === ""

    ){

        showNotification(
            "Please fill all complaint fields"
        );

        return;

    }

    /* BUTTON LOADING */

    submitComplaint.innerHTML =

    `
    <i class="fa-solid fa-spinner fa-spin"></i>
    Submitting...
    `;

    submitComplaint.disabled =
    true;

    setTimeout(() => {

        const complaintID =

        "RBI-" +
        Math.floor(
            Math.random() * 100000
        );

        submitComplaint.innerHTML =

        `
        <i class="fa-solid fa-check"></i>
        Complaint Submitted
        `;

        submitComplaint.style.background =

        "linear-gradient(90deg,#22C55E,#16A34A)";

        showPopup(

            `
            <h2>Complaint Registered</h2>

            <p>
                Complaint against
                <strong>${appName}</strong>
                submitted successfully.
            </p>

            <div class="popup-id">

                Complaint ID:
                <strong>${complaintID}</strong>

            </div>

            <div class="popup-details">

                <p>
                    <strong>Issue:</strong>
                    ${issueType}
                </p>

                <p>
                    RBI review may take
                    3-5 working days.
                </p>

            </div>
            `
        );

    },2500);

}


function showPopup(content){

    const popup =
    document.createElement(
        "div"
    );

    popup.classList.add(
        "popup"
    );

    popup.innerHTML =

    `
    <div class="popup-box">

        ${content}

        <button id="closePopup">

            Close

        </button>

    </div>
    `;

    document.body.appendChild(
        popup
    );

    document
    .getElementById(
        "closePopup"
    )
    .addEventListener(
        "click",
        () => {

            popup.remove();

            /* RESET COMPLAINT BUTTON & FORM */
            submitComplaint.disabled = false;
            submitComplaint.innerHTML = "Submit Complaint";
            submitComplaint.style.background = "";

            const userName = document.getElementById("userName");
            const appName = document.getElementById("appName");
            const complaintText = document.getElementById("complaintText");
            const issueType = document.getElementById("issueType");
            const evidenceUpload = document.getElementById("evidenceUpload");
            const evidenceUploadText = document.getElementById("evidenceUploadText");

            if (userName) userName.value = "";
            if (appName) appName.value = "";
            if (complaintText) complaintText.value = "";
            if (issueType) issueType.selectedIndex = 0;
            if (evidenceUpload) evidenceUpload.value = "";
            if (evidenceUploadText) evidenceUploadText.innerText = "Upload Evidence";

        }
    );

}


function showNotification(message){

    const notification =
    document.createElement(
        "div"
    );

    notification.classList.add(
        "notification"
    );

    notification.innerText =
    message;

    document.body.appendChild(
        notification
    );

    setTimeout(() => {

        notification.classList.add(
            "show"
        );

    },100);

    setTimeout(() => {

        notification.classList.remove(
            "show"
        );

        setTimeout(() => {

            notification.remove();

        },400);

    },3000);

}


const style =
document.createElement(
    "style"
);

style.innerHTML = `

.notification{

    position:fixed;

    top:30px;
    right:-400px;

    background:
    linear-gradient(
        90deg,
        #D41A1A,
        #FF2D2D
    );

    color:#F0F4F8;

    padding:16px 24px;

    border-radius:14px;

    font-size:14px;
    font-weight:600;

    z-index:99999;

    transition:0.5s ease;

    box-shadow:
    0 10px 35px rgba(0,0,0,0.25);

}

.notification.show{

    right:30px;

}

.popup{

    position:fixed;

    inset:0;

    background:
    rgba(0,0,0,0.65);

    display:flex;
    justify-content:center;
    align-items:center;

    z-index:999999;

    padding:20px;

}

.popup-box{

    width:100%;
    max-width:500px;

    background:#111111;

    border:
    1px solid rgba(255,255,255,0.08);

    padding:40px;

    border-radius:30px;

    text-align:center;

    color:#F0F4F8;

}

.popup-box h2{

    font-size:34px;

    margin-bottom:20px;

}

.popup-box p{

    color:#8A9BAB;

    line-height:1.8;

}

.popup-id{

    margin-top:25px;

    background:
    rgba(255,255,255,0.05);

    padding:18px;

    border-radius:18px;

}

.popup-details{

    margin-top:20px;

}

#closePopup{

    margin-top:30px;

    width:100%;
    height:60px;

    border:none;

    border-radius:18px;

    background:
    linear-gradient(
        90deg,
        #D41A1A,
        #FF2D2D
    );

    color:#F0F4F8;

    font-size:15px;
    font-weight:600;

    cursor:pointer;

}

`;

document.head.appendChild(style);


const evidenceUpload = document.getElementById("evidenceUpload");
const evidenceUploadText = document.getElementById("evidenceUploadText");
if (evidenceUpload && evidenceUploadText) {
    evidenceUpload.addEventListener("change", () => {
        const file = evidenceUpload.files[0];
        if (file) {
            evidenceUploadText.innerText = file.name;
            showNotification("Evidence file " + file.name + " uploaded successfully");
        } else {
            evidenceUploadText.innerText = "Upload Evidence";
        }
    });
}


if(typeof gsap === "undefined"){

    console.warn(
        "GSAP not loaded."
    );

}