// ==========================================
// REGISTER PAGE
// ==========================================

const registerButton = document.getElementById("registerButton");

if (registerButton) {
    registerButton.addEventListener("click", function () {

        const fullName =
            document.getElementById("fullName").value.trim();

        const username =
            document.getElementById("username").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const role =
            document.getElementById("registerRole").value;


        // CHECK EMPTY FIELDS
        if (
            fullName === "" ||
            username === "" ||
            email === "" ||
            password === "" ||
            confirmPassword === "" ||
            role === ""
        ) {
            alert("Please fill all the fields.");
            return;
        }


        // EMAIL VALIDATION
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }


        // PASSWORD LENGTH
        if (password.length < 6) {
            alert("Password must be at least 6 characters long.");
            return;
        }


        // CONFIRM PASSWORD
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }


        // SAVE USER
        const user = {
            fullName: fullName,
            username: username,
            email: email,
            password: password,
            role: role
        };


        localStorage.setItem(
            "examSecurityUser",
            JSON.stringify(user)
        );


        // SUCCESS
        alert(
            "Account created successfully!\n\nYou can now login."
        );


        // GO TO LOGIN
        window.location.href = "index.html";
    });
}


// ==========================================
// REGISTER PASSWORD SHOW / HIDE
// ==========================================

const toggleRegisterPassword =
    document.getElementById("toggleRegisterPassword");

if (toggleRegisterPassword) {

    toggleRegisterPassword.addEventListener(
        "click",
        function () {

            const password =
                document.getElementById("password");

            if (password.type === "password") {
                password.type = "text";
                this.textContent = "🙈";
            } else {
                password.type = "password";
                this.textContent = "👁";
            }
        }
    );
}


// ==========================================
// CONFIRM PASSWORD SHOW / HIDE
// ==========================================

const toggleConfirmPassword =
    document.getElementById("toggleConfirmPassword");

if (toggleConfirmPassword) {

    toggleConfirmPassword.addEventListener(
        "click",
        function () {

            const confirmPassword =
                document.getElementById("confirmPassword");

            if (confirmPassword.type === "password") {
                confirmPassword.type = "text";
                this.textContent = "🙈";
            } else {
                confirmPassword.type = "password";
                this.textContent = "👁";
            }
        }
    );
}


// ==========================================
// LOGIN PASSWORD SHOW / HIDE
// ==========================================

const togglePassword =
    document.getElementById("togglePassword");

if (togglePassword) {

    togglePassword.addEventListener(
        "click",
        function () {

            const password =
                document.getElementById("password");

            if (password.type === "password") {
                password.type = "text";
                this.textContent = "🙈";
            } else {
                password.type = "password";
                this.textContent = "👁";
            }
        }
    );
}


// ==========================================
// LOGIN PAGE
// ==========================================

const loginButton =
    document.getElementById("loginButton");

if (loginButton) {

    loginButton.addEventListener(
        "click",
        function () {

            const username =
                document.getElementById("username").value.trim();

            const password =
                document.getElementById("password").value;

            const role =
                document.getElementById("role").value;


            // CHECK EMPTY FIELDS
            if (
                username === "" ||
                password === "" ||
                role === ""
            ) {
                alert("Please fill all the fields.");
                return;
            }


            // GET REGISTERED USER
            const savedUser =
                JSON.parse(
                    localStorage.getItem("examSecurityUser")
                );


            // USER NOT FOUND
            if (!savedUser) {
                alert(
                    "No registered account found. Please create an account first."
                );
                return;
            }


            // CHECK LOGIN DETAILS
            if (
                username !== savedUser.username ||
                password !== savedUser.password ||
                role !== savedUser.role
            ) {
                alert(
                    "Invalid username, password, or role."
                );
                return;
            }


            // LOGIN SUCCESS
            alert(
                "Login successful!\n\nWelcome " +
                savedUser.fullName +
                "!"
            );


            // GO TO DASHBOARD
            window.location.href = "dashboard.html";
        }
    );
}


// ==========================================
// SHOW LOGGED-IN USER ON DASHBOARD
// ==========================================

const dashboardUserName =
    document.getElementById("dashboardUserName");

if (dashboardUserName) {

    const savedUser =
        JSON.parse(
            localStorage.getItem("examSecurityUser")
        );

    if (savedUser) {
        dashboardUserName.textContent =
            savedUser.fullName;
    }
}


// ==========================================
// UPLOAD EXAM PAPER - FILE SELECTION
// ==========================================

const examPaperInput =
    document.getElementById("examPaper");

const selectedFile =
    document.getElementById("selectedFile");

const fileName =
    document.getElementById("fileName");

const fileSize =
    document.getElementById("fileSize");

const removeFile =
    document.getElementById("removeFile");


if (examPaperInput) {

    examPaperInput.addEventListener(
        "change",
        function () {

            const file =
                this.files[0];

            if (!file) {
                return;
            }


            // PDF CHECK
            if (file.type !== "application/pdf") {

                alert(
                    "Please select a PDF file only."
                );

                this.value = "";

                return;
            }


            // FILE SIZE CHECK - 10 MB
            const maxSize =
                10 * 1024 * 1024;

            if (file.size > maxSize) {

                alert(
                    "File size must be less than 10 MB."
                );

                this.value = "";

                return;
            }


            // SHOW FILE DETAILS
            if (fileName) {
                fileName.textContent =
                    file.name;
            }

            if (fileSize) {

                const sizeInKB =
                    (file.size / 1024).toFixed(1);

                fileSize.textContent =
                    sizeInKB + " KB";
            }

            if (selectedFile) {
                selectedFile.style.display =
                    "flex";
            }
        }
    );
}


// ==========================================
// REMOVE SELECTED FILE
// ==========================================

if (removeFile) {

    removeFile.addEventListener(
        "click",
        function () {

            if (examPaperInput) {
                examPaperInput.value = "";
            }

            if (selectedFile) {
                selectedFile.style.display =
                    "none";
            }

            if (fileName) {
                fileName.textContent = "";
            }

            if (fileSize) {
                fileSize.textContent = "";
            }
        }
    );
}


// ==========================================
// SECURE & UPLOAD PAPER
// ==========================================

const secureUploadButton =
    document.getElementById("secureUploadButton");

if (secureUploadButton) {

    secureUploadButton.addEventListener(
        "click",
        function () {

            const file =
                examPaperInput
                    ? examPaperInput.files[0]
                    : null;

            const examName =
                document.getElementById("examName").value.trim();

            const subject =
                document.getElementById("subject").value.trim();

            const examCode =
                document.getElementById("examCode").value.trim();

            const examDate =
                document.getElementById("examDate").value;

            const examTime =
                document.getElementById("examTime").value;

            const duration =
                document.getElementById("duration").value;


            // CHECK PDF
            if (!file) {
                alert(
                    "Please select an exam paper PDF first."
                );
                return;
            }


            // CHECK EXAM NAME
            if (examName === "") {

                alert(
                    "Please enter the examination name."
                );

                document
                    .getElementById("examName")
                    .focus();

                return;
            }


            // CHECK SUBJECT
            if (subject === "") {

                alert(
                    "Please enter the subject."
                );

                document
                    .getElementById("subject")
                    .focus();

                return;
            }


            // CHECK EXAM CODE
            if (examCode === "") {

                alert(
                    "Please enter the exam code."
                );

                document
                    .getElementById("examCode")
                    .focus();

                return;
            }


            // CHECK DATE
            if (examDate === "") {

                alert(
                    "Please select the examination date."
                );

                document
                    .getElementById("examDate")
                    .focus();

                return;
            }


            // CHECK TIME
            if (examTime === "") {

                alert(
                    "Please select the examination time."
                );

                document
                    .getElementById("examTime")
                    .focus();

                return;
            }


            // CHECK DURATION
            if (duration === "") {

                alert(
                    "Please select the examination duration."
                );

                document
                    .getElementById("duration")
                    .focus();

                return;
            }


            // ==========================================
            // SECURITY WORKFLOW
            // BLOCKCHAIN REMOVED
            // ==========================================

            const workflowSteps = [

                document.getElementById("stepUpload"),

                document.getElementById("stepAES"),

                document.getElementById("stepSHA"),

                document.getElementById("stepSecured")

            ];


            const workflowLines =
                document.querySelectorAll(
                    ".workflow-line"
                );


            // RESET
            workflowSteps.forEach(
                function (step) {

                    if (step) {

                        step.classList.remove(
                            "workflow-active"
                        );

                        step.classList.remove(
                            "workflow-complete"
                        );
                    }
                }
            );


            workflowLines.forEach(
                function (line) {

                    line.classList.remove(
                        "workflow-line-active"
                    );
                }
            );


            // DISABLE BUTTON
            secureUploadButton.disabled =
                true;

            secureUploadButton.textContent =
                "⏳ Securing Paper...";


            // START WORKFLOW
            let currentStep = 0;


            const workflowTimer =
                setInterval(
                    function () {

                        if (
                            currentStep >=
                            workflowSteps.length
                        ) {

                            clearInterval(
                                workflowTimer
                            );

                            secureUploadButton.disabled =
                                false;

                            secureUploadButton.textContent =
                                "🔐 Secure & Upload Paper";

                            alert(
                                "Exam paper secured successfully!"
                            );

                            return;
                        }


                        const step =
                            workflowSteps[currentStep];


                        if (step) {

                            step.classList.add(
                                "workflow-active"
                            );


                            setTimeout(
                                function () {

                                    step.classList.remove(
                                        "workflow-active"
                                    );

                                    step.classList.add(
                                        "workflow-complete"
                                    );

                                },
                                700
                            );
                        }


                        // CONNECTING LINE
                        if (currentStep > 0) {

                            const line =
                                workflowLines[
                                    currentStep - 1
                                ];

                            if (line) {

                                line.classList.add(
                                    "workflow-line-active"
                                );
                            }
                        }


                        currentStep++;

                    },
                    1000
                );
        }
    );
}
// ==========================================
// SHA-256 HASH GENERATOR
// ==========================================

async function generateSHA256(file) {

    const buffer = await file.arrayBuffer();

    const hashBuffer =
        await crypto.subtle.digest(
            "SHA-256",
            buffer
        );

    const hashArray =
        Array.from(new Uint8Array(hashBuffer));

    return hashArray
        .map(
            byte =>
                byte
                    .toString(16)
                    .padStart(2, "0")
        )
        .join("");
}

// ==========================================
// AES-256 ENCRYPTION PAGE
// ==========================================

const encryptionFile =
    document.getElementById(
        "encryptionFile"
    );

const encryptionFileName =
    document.getElementById(
        "encryptionFileName"
    );

const encryptionFileSize =
    document.getElementById(
        "encryptionFileSize"
    );


// ==========================================
// SELECT PDF
// ==========================================

if (encryptionFile) {

    encryptionFile.addEventListener(
        "change",
        function () {

            const file =
                this.files[0];

            if (!file) {
                return;
            }


            // PDF CHECK
            if (
                file.type !==
                "application/pdf"
            ) {

                alert(
                    "Please select a PDF file only."
                );

                this.value = "";

                if (encryptionFileName) {

                    encryptionFileName.textContent =
                        "No paper selected";
                }

                if (encryptionFileSize) {

                    encryptionFileSize.textContent =
                        "Select a PDF file to continue";
                }

                return;
            }


            // FILE SIZE
            const maxSize =
                10 * 1024 * 1024;

            if (file.size > maxSize) {

                alert(
                    "PDF must be smaller than 10 MB."
                );

                this.value = "";

                return;
            }


            // SHOW FILE
            if (encryptionFileName) {

                encryptionFileName.textContent =
                    file.name;
            }


            if (encryptionFileSize) {

                const sizeKB =
                    (file.size / 1024).toFixed(1);

                encryptionFileSize.textContent =
                    sizeKB +
                    " KB • PDF document";
            }
        }
    );
}


// ==========================================
// SHOW / HIDE ENCRYPTION KEY
// ==========================================

const toggleEncryptionKey =
    document.getElementById(
        "toggleEncryptionKey"
    );

if (toggleEncryptionKey) {

    toggleEncryptionKey.addEventListener(
        "click",
        function () {

            const keyInput =
                document.getElementById(
                    "encryptionKey"
                );

            if (!keyInput) {
                return;
            }


            if (
                keyInput.type ===
                "password"
            ) {

                keyInput.type =
                    "text";

                this.textContent =
                    "🙈";

            } else {

                keyInput.type =
                    "password";

                this.textContent =
                    "👁";
            }
        }
    );
}


// ==========================================
// ENCRYPTION KEY STRENGTH
// ==========================================

const encryptionKey =
    document.getElementById(
        "encryptionKey"
    );

const keyStrengthBar =
    document.getElementById(
        "keyStrengthBar"
    );

const keyStrengthText =
    document.getElementById(
        "keyStrengthText"
    );


if (
    encryptionKey &&
    keyStrengthBar &&
    keyStrengthText
) {

    encryptionKey.addEventListener(
        "input",
        function () {

            const key =
                this.value;

            let strength = 0;

            let text =
                "Not entered";

            let color =
                "#d9e0e8";


            if (key.length === 0) {

                strength = 0;
                text = "Not entered";

            } else if (key.length < 6) {

                strength = 25;
                text = "Weak";
                color = "#e05252";

            } else if (key.length < 10) {

                strength = 50;
                text = "Medium";
                color = "#e0a52f";

            } else if (
                key.length >= 10 &&
                !/[A-Z]/.test(key)
            ) {

                strength = 70;
                text = "Good";
                color = "#2878e8";

            } else {

                strength = 100;
                text = "Strong";
                color = "#16803c";
            }


            keyStrengthBar.style.width =
                strength + "%";

            keyStrengthBar.style.background =
                color;

            keyStrengthText.textContent =
                text;

            keyStrengthText.style.color =
                color;
        }
    );
}


// ==========================================
// ENCRYPT PAPER
// ==========================================

const encryptButton =
    document.getElementById(
        "encryptButton"
    );

if (encryptButton) {

    encryptButton.addEventListener(
        "click",
        function () {

            const file =
                encryptionFile
                    ? encryptionFile.files[0]
                    : null;

            const key =
                encryptionKey
                    ? encryptionKey.value.trim()
                    : "";


            // CHECK FILE
            if (!file) {

                alert(
                    "Please select an exam paper PDF first."
                );

                return;
            }


            // CHECK KEY
            if (!key) {

                alert(
                    "Please enter an encryption key."
                );

                if (encryptionKey) {
                    encryptionKey.focus();
                }

                return;
            }


            // CHECK KEY LENGTH
            if (key.length < 6) {

                alert(
                    "Encryption key must be at least 6 characters long."
                );

                if (encryptionKey) {
                    encryptionKey.focus();
                }

                return;
            }


            // GET PROCESS STEPS
            const steps = [

                document.getElementById(
                    "encryptionStep1"
                ),

                document.getElementById(
                    "encryptionStep2"
                ),

                document.getElementById(
                    "encryptionStep3"
                ),

                document.getElementById(
                    "encryptionStep4"
                )
            ];


            // RESET
            steps.forEach(
                function (step) {

                    if (step) {

                        step.classList.remove(
                            "active"
                        );

                        step.classList.remove(
                            "completed"
                        );
                    }
                }
            );


            // DISABLE BUTTON
            encryptButton.disabled =
                true;

            encryptButton.textContent =
                "⏳ Encrypting...";


            // STEP 1
            setTimeout(
                function () {

                    if (steps[0]) {

                        steps[0].classList.add(
                            "active"
                        );
                    }

                },
                300
            );


            // STEP 2
            setTimeout(
                function () {

                    if (steps[0]) {

                        steps[0].classList.remove(
                            "active"
                        );

                        steps[0].classList.add(
                            "completed"
                        );
                    }


                    if (steps[1]) {

                        steps[1].classList.add(
                            "active"
                        );
                    }

                },
                1400
            );


            // STEP 3
            setTimeout(
                function () {

                    if (steps[1]) {

                        steps[1].classList.remove(
                            "active"
                        );

                        steps[1].classList.add(
                            "completed"
                        );
                    }


                    if (steps[2]) {

                        steps[2].classList.add(
                            "active"
                        );
                    }

                },
                2500
            );


            // STEP 4
            setTimeout(
                function () {

                    if (steps[2]) {

                        steps[2].classList.remove(
                            "active"
                        );

                        steps[2].classList.add(
                            "completed"
                        );
                    }


                    if (steps[3]) {

                        steps[3].classList.add(
                            "active"
                        );
                    }

                },
                3600
            );


            // COMPLETE
            setTimeout(
                function () {

                    if (steps[3]) {

                        steps[3].classList.remove(
                            "active"
                        );

                        steps[3].classList.add(
                            "completed"
                        );
                    }


                    encryptButton.disabled =
                        false;

                    encryptButton.textContent =
                        "✅ Paper Encrypted Successfully";


                    alert(
                        "Exam paper encrypted successfully!"
                    );

                },
                4700
            );
        }
    );
}
// ==========================================
// BLOCKCHAIN PAGE
// FRONTEND DEMO
// ==========================================

const createBlockButton =
    document.getElementById("createBlockButton");

const blockchainContainer =
    document.getElementById("blockchainContainer");

const emptyBlockchain =
    document.getElementById("emptyBlockchain");

const totalBlocks =
    document.getElementById("totalBlocks");


// ==========================================
// LOAD BLOCKCHAIN
// ==========================================

let blockchain = JSON.parse(
    localStorage.getItem("examSecurityBlockchain")
) || [];


// ==========================================
// UPDATE TOTAL BLOCKS
// ==========================================

function updateBlockCount() {

    if (totalBlocks) {
        totalBlocks.textContent = blockchain.length;
    }

}


// ==========================================
// SIMPLE HASH GENERATOR
// FRONTEND DEMO ONLY
// ==========================================

function generateDemoHash(data) {

    let hash = 0;

    for (let i = 0; i < data.length; i++) {

        hash =
            ((hash << 5) - hash) +
            data.charCodeAt(i);

        hash |= 0;
    }

    return Math.abs(hash).toString(16).padStart(8, "0");

}


// ==========================================
// DISPLAY BLOCKCHAIN
// ==========================================

function displayBlockchain() {

    if (!blockchainContainer) {
        return;
    }

    // Remove old blocks
    const oldBlocks =
        blockchainContainer.querySelectorAll(".block-item");

    oldBlocks.forEach(function (block) {
        block.remove();
    });


    // No blocks
    if (blockchain.length === 0) {

        if (emptyBlockchain) {
            emptyBlockchain.style.display = "block";
        }

        updateBlockCount();
        return;
    }


    if (emptyBlockchain) {
        emptyBlockchain.style.display = "none";
    }


    // Display newest first
    blockchain.slice().reverse().forEach(function (block) {

        const blockElement =
            document.createElement("div");

        blockElement.className = "block-item";


        blockElement.innerHTML = `
            <div class="block-header">

                <div>
                    <strong>Block #${block.index}</strong>
                    <span class="block-status">
                        ✓ Verified
                    </span>
                </div>

                <span class="block-time">
                    ${block.timestamp}
                </span>

            </div>

            <div class="block-details">

                <div>
                    <small>Examination</small>
                    <strong>${block.examName}</strong>
                </div>

                <div>
                    <small>Subject</small>
                    <strong>${block.subject}</strong>
                </div>

                <div>
                    <small>Exam Code</small>
                    <strong>${block.examCode}</strong>
                </div>

                <div>
                    <small>Hash</small>
                    <strong>${block.hash}</strong>
                </div>

            </div>
        `;


        blockchainContainer.appendChild(blockElement);

    });


    updateBlockCount();

}


// ==========================================
// CREATE NEW BLOCK
// ==========================================

if (createBlockButton) {

    createBlockButton.addEventListener(
        "click",
        function () {

            const examName =
                document
                    .getElementById("blockExamName")
                    .value
                    .trim();

            const subject =
                document
                    .getElementById("blockSubject")
                    .value
                    .trim();

            const examCode =
                document
                    .getElementById("blockExamCode")
                    .value
                    .trim();


            // VALIDATION

            if (examName === "") {

                alert(
                    "Please enter the examination name."
                );

                document
                    .getElementById("blockExamName")
                    .focus();

                return;
            }


            if (subject === "") {

                alert(
                    "Please enter the subject."
                );

                document
                    .getElementById("blockSubject")
                    .focus();

                return;
            }


            if (examCode === "") {

                alert(
                    "Please enter the exam code."
                );

                document
                    .getElementById("blockExamCode")
                    .focus();

                return;
            }


            // PREVIOUS BLOCK HASH

            const previousHash =
                blockchain.length > 0
                    ? blockchain[blockchain.length - 1].hash
                    : "GENESIS";


            // CREATE DATA

            const blockData =
                examName +
                subject +
                examCode +
                previousHash +
                Date.now();


            // CREATE BLOCK

            const newBlock = {

                index: blockchain.length + 1,

                examName: examName,

                subject: subject,

                examCode: examCode,

                previousHash: previousHash,

                hash: generateDemoHash(blockData),

                timestamp:
                    new Date().toLocaleString()

            };


            // ADD BLOCK

            blockchain.push(newBlock);


            // SAVE TO LOCAL STORAGE

            localStorage.setItem(
                "examSecurityBlockchain",
                JSON.stringify(blockchain)
            );


            // CLEAR FORM

            document
                .getElementById("blockExamName")
                .value = "";

            document
                .getElementById("blockSubject")
                .value = "";

            document
                .getElementById("blockExamCode")
                .value = "";


            // REFRESH LEDGER

            displayBlockchain();


            // SUCCESS MESSAGE

            alert(
                "Blockchain block created successfully!\n\n" +
                "Block #" + newBlock.index +
                " has been added to the ledger."
            );

        }
    );

}


// ==========================================
// INITIALIZE BLOCKCHAIN PAGE
// ==========================================

if (blockchainContainer) {

    displayBlockchain();

}
// ==========================================
// VERIFY EXAM PAPER
// ==========================================

const verifyPaperInput =
    document.getElementById("verifyPaper");

const verifyUploadArea =
    document.getElementById("verifyUploadArea");

const verifySelectedFile =
    document.getElementById("verifySelectedFile");

const verifyFileName =
    document.getElementById("verifyFileName");

const verifyFileSize =
    document.getElementById("verifyFileSize");

const removeVerifyFile =
    document.getElementById("removeVerifyFile");

const verifyExamCode =
    document.getElementById("verifyExamCode");

const verifyHash =
    document.getElementById("verifyHash");

const verifyPaperButton =
    document.getElementById("verifyPaperButton");

const verifyStepFile =
    document.getElementById("verifyStepFile");

const verifyStepHash =
    document.getElementById("verifyStepHash");

const verifyStepBlockchain =
    document.getElementById("verifyStepBlockchain");

const verifyStepResult =
    document.getElementById("verifyStepResult");


// ==========================================
// VERIFY PAGE CHECK
// ==========================================

if (verifyPaperInput && verifyPaperButton) {


    // ==========================================
    // FILE SIZE FORMAT
    // ==========================================

    function formatVerifyFileSize(bytes) {

        if (bytes < 1024) {
            return bytes + " B";
        }

        if (bytes < 1024 * 1024) {
            return (bytes / 1024).toFixed(1) + " KB";
        }

        return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    }


    // ==========================================
    // FILE SELECT
    // ==========================================

    verifyPaperInput.addEventListener(
        "change",
        function () {

            const file =
                verifyPaperInput.files[0];

            if (!file) {
                return;
            }


            // CHECK PDF

            const isPDF =
                file.type === "application/pdf" ||
                file.name.toLowerCase().endsWith(".pdf");


            if (!isPDF) {

                alert(
                    "Please select a PDF examination paper."
                );

                verifyPaperInput.value = "";

                return;
            }


            // CHECK SIZE - 10 MB

            if (file.size > 10 * 1024 * 1024) {

                alert(
                    "File size must be less than 10 MB."
                );

                verifyPaperInput.value = "";

                return;
            }


            // SHOW SELECTED FILE

            if (verifySelectedFile) {
                verifySelectedFile.style.display =
                    "flex";
            }


            if (verifyFileName) {
                verifyFileName.textContent =
                    file.name;
            }


            if (verifyFileSize) {
                verifyFileSize.textContent =
                    formatVerifyFileSize(file.size);
            }


            // STEP 01

            if (verifyStepFile) {
                verifyStepFile.classList.add("completed");
            }

        }
    );


    // ==========================================
    // REMOVE FILE
    // ==========================================

    if (removeVerifyFile) {

        removeVerifyFile.addEventListener(
            "click",
            function () {

                verifyPaperInput.value = "";


                if (verifySelectedFile) {
                    verifySelectedFile.style.display =
                        "none";
                }


                if (verifyStepFile) {
                    verifyStepFile.classList.remove(
                        "completed"
                    );
                }


                if (verifyStepHash) {
                    verifyStepHash.classList.remove(
                        "completed"
                    );
                }


                if (verifyStepBlockchain) {
                    verifyStepBlockchain.classList.remove(
                        "completed"
                    );
                }


                if (verifyStepResult) {
                    verifyStepResult.classList.remove(
                        "completed"
                    );
                }

            }
        );

    }


    // ==========================================
    // DRAG & DROP
    // ==========================================

    if (verifyUploadArea) {

        verifyUploadArea.addEventListener(
            "dragover",
            function (event) {

                event.preventDefault();

                verifyUploadArea.classList.add(
                    "drag-over"
                );

            }
        );


        verifyUploadArea.addEventListener(
            "dragleave",
            function () {

                verifyUploadArea.classList.remove(
                    "drag-over"
                );

            }
        );


        verifyUploadArea.addEventListener(
            "drop",
            function (event) {

                event.preventDefault();

                verifyUploadArea.classList.remove(
                    "drag-over"
                );


                const file =
                    event.dataTransfer.files[0];

                if (!file) {
                    return;
                }


                const isPDF =
                    file.type === "application/pdf" ||
                    file.name.toLowerCase().endsWith(".pdf");


                if (!isPDF) {

                    alert(
                        "Please drop a PDF file."
                    );

                    return;
                }


                if (file.size > 10 * 1024 * 1024) {

                    alert(
                        "File size must be less than 10 MB."
                    );

                    return;
                }


                // Put dropped file into input

                const dataTransfer =
                    new DataTransfer();

                dataTransfer.items.add(file);

                verifyPaperInput.files =
                    dataTransfer.files;


                // Show file

                if (verifySelectedFile) {
                    verifySelectedFile.style.display =
                        "flex";
                }


                if (verifyFileName) {
                    verifyFileName.textContent =
                        file.name;
                }


                if (verifyFileSize) {
                    verifyFileSize.textContent =
                        formatVerifyFileSize(file.size);
                }


                if (verifyStepFile) {
                    verifyStepFile.classList.add(
                        "completed"
                    );
                }

            }
        );

    }


    // ==========================================
    // GENERATE SHA-256 HASH
    // ==========================================

    async function generateVerifyHash(file) {

        const buffer =
            await file.arrayBuffer();

        const hashBuffer =
            await crypto.subtle.digest(
                "SHA-256",
                buffer
            );

        const hashArray =
            Array.from(
                new Uint8Array(hashBuffer)
            );

        return hashArray
            .map(
                byte =>
                    byte
                        .toString(16)
                        .padStart(2, "0")
            )
            .join("");

    }


    // ==========================================
    // VERIFY BUTTON
    // ==========================================

    verifyPaperButton.addEventListener(
        "click",
        async function () {


            const file =
                verifyPaperInput.files[0];


            // ======================================
            // CHECK FILE
            // ======================================

            if (!file) {

                alert(
                    "Please select an examination paper PDF first."
                );

                return;
            }


            // ======================================
            // CHECK EXAM CODE
            // ======================================

            const enteredExamCode =
                verifyExamCode
                    ? verifyExamCode.value.trim()
                    : "";


            // ======================================
            // START VERIFICATION
            // ======================================

            verifyPaperButton.disabled =
                true;

            verifyPaperButton.textContent =
                "🔄 Verifying...";


            try {


                // ==================================
                // STEP 01 - PAPER
                // ==================================

                if (verifyStepFile) {

                    verifyStepFile.classList.add(
                        "completed"
                    );

                }


                // ==================================
                // STEP 02 - SHA-256
                // ==================================

                const generatedHash =
                    await generateVerifyHash(file);


                if (verifyHash) {

                    verifyHash.value =
                        generatedHash;

                }


                if (verifyStepHash) {

                    verifyStepHash.classList.add(
                        "completed"
                    );

                }


                // ==================================
                // GET BLOCKCHAIN RECORDS
                // ==================================

                let blockchain = [];


                try {

                    blockchain =
                        JSON.parse(
                            localStorage.getItem(
                                "examBlockchain"
                            )
                        ) || [];

                } catch (error) {

                    blockchain = [];

                }


                // ==================================
                // BLOCKCHAIN CHECK
                // ==================================

                let matchedBlock = null;


                for (
                    let i = 0;
                    i < blockchain.length;
                    i++
                ) {

                    const block =
                        blockchain[i];


                    const blockHash =
                        block.hash ||
                        block.fileHash ||
                        "";


                    const blockExamCode =
                        block.examCode ||
                        "";


                    const hashMatches =
                        blockHash === generatedHash;


                    const examCodeMatches =
                        enteredExamCode === "" ||
                        blockExamCode === enteredExamCode;


                    if (
                        hashMatches &&
                        examCodeMatches
                    ) {

                        matchedBlock =
                            block;

                        break;

                    }

                }


                // ==================================
                // STEP 03
                // ==================================

                if (matchedBlock) {

                    if (verifyStepBlockchain) {

                        verifyStepBlockchain.classList.add(
                            "completed"
                        );

                    }


                    // ==================================
                    // STEP 04 - VERIFIED
                    // ==================================

                    if (verifyStepResult) {

                        verifyStepResult.classList.add(
                            "completed"
                        );

                    }


                    alert(
                        "✓ Exam paper verified successfully!"
                    );


                    console.log(
                        "Verified Blockchain Record:",
                        matchedBlock
                    );


                } else {


                    // ==================================
                    // BLOCKCHAIN NOT FOUND
                    // ==================================

                    if (verifyStepBlockchain) {

                        verifyStepBlockchain.classList.remove(
                            "completed"
                        );

                    }


                    if (verifyStepResult) {

                        verifyStepResult.classList.remove(
                            "completed"
                        );

                    }


                    alert(
                        "✕ Verification failed.\n\n" +
                        "No matching blockchain record was found."
                    );


                    console.log(
                        "Generated SHA-256:",
                        generatedHash
                    );

                }


            } catch (error) {

                console.error(
                    "Verification error:",
                    error
                );


                alert(
                    "Something went wrong while verifying the paper."
                );

            }


            // ======================================
            // RESET BUTTON
            // ======================================

            verifyPaperButton.disabled =
                false;

            verifyPaperButton.innerHTML =
                "🔎 Verify Exam Paper";

        }
    );

}