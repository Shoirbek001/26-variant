
const tasks = [
    {
        id: 1,
        title: "For sikli",
        description: "4 xonali sonlarni toping: raqamlari teskari yozilganda hosil bo‘lgan son dastlabki sondan 4 marta katta bo‘lsin.",
        file: "1_for.cpp"
    },
    {
        id: 2,
        title: "Satrlar",
        description: "DASTUR kaliti yordamida Vigenere shifri orqali matnni shifrlang, deshifrlang va dastlabki matn bilan solishtiring.",
        file: "2_strings.cpp"
    },
    {
        id: 3,
        title: "Funksiyalar",
        description: "2 dan 16 gacha bo‘lgan sanoq sistemalari orasida sonlarni o‘tkazuvchi convert funksiyasini yarating.",
        file: "3_functions.cpp"
    },
    {
        id: 4,
        title: "Rekursiya",
        description: "n = 4 juft qavs uchun barcha to‘g‘ri muvozanatlangan qavs ketma-ketliklarini rekursiya orqali hosil qiling.",
        file: "4_recursion.cpp"
    },
    {
        id: 5,
        title: "Bir o‘lchamli massiv",
        description: "Insertion Sort yordamida massivni tartiblang va har bir qadamdan keyingi holatini ko‘rsating.",
        file: "5_array.cpp"
    },
    {
        id: 6,
        title: "Ikki o‘lchamli massiv",
        description: "Minesweeper matritsasida har bir bo‘sh katak atrofidagi minalar sonini hisoblang.",
        file: "6_matrix.cpp"
    }
];

// Judge0 kompilyator manzili
const API_URL = "https://ce.judge0.com";

// HTML elementlari
const taskList = document.getElementById("taskList");
const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const fileName = document.getElementById("fileName");
const codeEditor = document.getElementById("codeEditor");
const stdinInput = document.getElementById("stdinInput");
const output = document.getElementById("output");

const runBtn = document.getElementById("runBtn");
const runStatus = document.getElementById("runStatus");
const executionTime = document.getElementById("executionTime");
const memoryUsage = document.getElementById("memoryUsage");

const pasteBtn = document.getElementById("pasteBtn");
const copyBtn = document.getElementById("copyBtn");
const resetBtn = document.getElementById("resetBtn");

let selectedTask = null;
let originalCode = "";

// Har bir masalaning tahrirlangan kodini saqlash
const savedCodes = {};

// Fayl yuklash so‘rovlari ketma-ketligini nazorat qilish
let loadRequestNumber = 0;

// Masalalar ro‘yxatini chiqarish
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const button = document.createElement("button");

        button.className = "task-item";
        button.type = "button";

        button.innerHTML = `
            <span class="task-number">
                ${String(task.id).padStart(2, "0")}
            </span>
            <span class="task-name">${task.title}</span>
        `;

        button.addEventListener("click", () => {
            selectTask(task.id);
        });

        taskList.appendChild(button);
    });
}

// Tanlangan masalani yuklash
async function selectTask(id) {
    const task = tasks.find(item => item.id === id);

    if (!task) return;

    // Avvalgi masaladagi tahrirni saqlash
    if (selectedTask && codeEditor.value.trim() !== "") {
        savedCodes[selectedTask.id] = codeEditor.value;
    }

    selectedTask = task;

    const requestNumber = ++loadRequestNumber;

    // Aktiv tugmani belgilash
    document.querySelectorAll(".task-item").forEach((button, index) => {
        button.classList.toggle(
            "active",
            tasks[index].id === id
        );
    });

    taskTitle.textContent = task.title;
    taskDescription.textContent = task.description;
    fileName.textContent = task.file;

    stdinInput.value = "";
    executionTime.textContent = "Execution time: —";
    memoryUsage.textContent = "Memory: —";

    // Agar oldin tahrirlangan kod bo‘lsa, uni ko‘rsatish
    if (Object.prototype.hasOwnProperty.call(savedCodes, id)) {
        codeEditor.value = savedCodes[id];
        originalCode = savedCodes[id];

        output.textContent = "Saqlangan kod yuklandi.";
        runStatus.textContent = "TAYYOR";
        return;
    }

    codeEditor.value = "";
    originalCode = "";

    output.textContent = "C++ fayl yuklanmoqda...";
    runStatus.textContent = "YUKLANMOQDA";

    try {
        const response = await fetch(`./codes/${task.file}`, {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error(
                `Fayl topilmadi (${response.status}): ${task.file}`
            );
        }

        const code = await response.text();

        // Foydalanuvchi shu vaqt ichida boshqa masalaga o'tgan bo‘lsa,
        // eski so‘rov yangi muharrirni o‘zgartirmaydi.
        if (requestNumber !== loadRequestNumber) return;

        if (!code.trim()) {
            throw new Error("C++ fayl bo‘sh.");
        }

        codeEditor.value = code;
        originalCode = code;

        output.textContent =
            "Kod muvaffaqiyatli yuklandi. RUN CODE tugmasini bosing.";

        runStatus.textContent = "TAYYOR";

    } catch (error) {
        if (requestNumber !== loadRequestNumber) return;

        codeEditor.value = "";

        output.textContent =
            "KODNI YUKLASHDA XATOLIK!\n\n" +
            error.message +
            "\n\nFayl nomi va codes papkasining joylashuvini tekshiring.";

        runStatus.textContent = "XATOLIK";
    }
}

// Judge0 natijasini ko‘rsatish
function showResult(result) {
    const status = result.status?.description || "Noma'lum holat";

    const parts = [];

    if (result.stdout) {
        parts.push(result.stdout);
    }

    if (result.compile_output) {
        parts.push(
            "KOMPILYATSIYA XATOSI:\n" + result.compile_output
        );
    }

    if (result.stderr) {
        parts.push("XATOLIK:\n" + result.stderr);
    }

    if (result.message) {
        parts.push("XABAR:\n" + result.message);
    }

    if (result.exit_code !== null && result.exit_code !== undefined) {
        parts.push("Exit code: " + result.exit_code);
    }

    output.textContent = parts.length
        ? parts.join("\n\n")
        : "Dastur natija qaytarmadi.";

    runStatus.textContent = status.toUpperCase();

    executionTime.textContent =
        "Execution time: " + (result.time ?? "—") + " s";

    memoryUsage.textContent =
        "Memory: " + (result.memory ?? "—") + " KB";
}

// Kodni Judge0 orqali ishga tushirish
async function runCode() {
    const sourceCode = codeEditor.value;

    if (!sourceCode.trim()) {
        output.textContent = "Iltimos, avval C++ kodini kiriting.";
        return;
    }

    runBtn.disabled = true;
    runBtn.textContent = "BAJARILMOQDA...";
    runStatus.textContent = "BAJARILMOQDA";

    output.textContent = "Judge0 kompilyatoriga so‘rov yuborilmoqda...";

    executionTime.textContent = "Execution time: —";
    memoryUsage.textContent = "Memory: —";

    try {
        // Kodni kompilyatorga yuborish
        const response = await fetch(
            `${API_URL}/submissions?base64_encoded=false&wait=false`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    source_code: sourceCode,
                    language_id: 54,
                    stdin: stdinInput.value,
                    cpu_time_limit: 5,
                    memory_limit: 128000
                })
            }
        );

        if (!response.ok) {
            const message = await response.text();

            throw new Error(
                `Judge0 xatosi (${response.status}): ${message}`
            );
        }

        const data = await response.json();

        if (!data.token) {
            throw new Error("Kompilyator token qaytarmadi.");
        }

        output.textContent =
            "Kod navbatga qo‘yildi. Natija kutilmoqda...";

        let result = null;

        // Natijani kutish
        for (let i = 0; i < 30; i++) {
            await new Promise(resolve => setTimeout(resolve, 1000));

            const checkResponse = await fetch(
                `${API_URL}/submissions/${data.token}?base64_encoded=false`
            );

            if (!checkResponse.ok) {
                throw new Error(
                    "Natijani olishda xatolik: " + checkResponse.status
                );
            }

            result = await checkResponse.json();

            const statusId = result.status?.id;

            // 1 = In Queue, 2 = Processing
            if (statusId !== 1 && statusId !== 2) {
                break;
            }

            output.textContent =
                `Dastur bajarilmoqda... (${i + 1}/30)`;
        }

        if (!result || [1, 2].includes(result.status?.id)) {
            throw new Error(
                "Kompilyatsiya uchun vaqt tugadi. Qayta urinib ko‘ring."
            );
        }

        showResult(result);

    } catch (error) {
        output.textContent =
            "ISHGA TUSHIRISHDA XATOLIK!\n\n" +
            error.message +
            "\n\nInternet aloqasini yoki Judge0 xizmatini tekshiring.";

        runStatus.textContent = "XATOLIK";

    } finally {
        runBtn.disabled = false;
        runBtn.textContent = "▶ RUN CODE";
    }
}

// PASTE — clipboarddan kod joylashtirish
pasteBtn.addEventListener("click", async () => {
    try {
        const text = await navigator.clipboard.readText();

        codeEditor.value = text;

        if (selectedTask) {
            savedCodes[selectedTask.id] = text;
        }

        output.textContent = "Kod joylashtirildi.";

    } catch (error) {
        output.textContent =
            "Clipboardga ruxsat berilmadi. Ctrl + V orqali joylashtiring.";
    }
});

// COPY — kodni nusxalash
copyBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(codeEditor.value);

        copyBtn.textContent = "NUSXALANDI!";

        setTimeout(() => {
            copyBtn.textContent = "COPY";
        }, 1500);

    } catch (error) {
        output.textContent = "Nusxalash amalga oshmadi.";
    }
});

// RESET — dastlabki kodni tiklash
resetBtn.addEventListener("click", () => {
    if (!selectedTask) return;

    codeEditor.value = originalCode;
    savedCodes[selectedTask.id] = originalCode;

    output.textContent = "Kod dastlabki holatiga qaytarildi.";
    runStatus.textContent = "TAYYOR";
});

// RUN CODE
runBtn.addEventListener("click", runCode);

// Saytni ishga tushirish
renderTasks();
selectTask(1);

console.log("CODE LAB | 26-VARIANT ishga tushdi.");
