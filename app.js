



const flashcards = {
    en: [
        { term: "Variable", definition: "A container for storing data values." },
        { term: "Function", definition: "A block of code that performs a specific task." },
        { term: "Loop", definition: "A control structure that repeats a block of code." },
        { term: "List", definition: "A collection of items that are ordered and changeable." },
        { term: "Dictionary", definition: "A collection of key-value pairs that are unordered and changeable." },
        { term: "Tuple", definition: "A collection of items that are ordered and unchangeable." },
        { term: "Class", definition: "A blueprint for creating objects in Python." },
        { term: "Module", definition: "A file containing Python code that can be imported and reused." },
        { term: "Exception", definition: "An error that occurs during the execution of a program." },
        { term: "Debugging", definition: "The process of finding and fixing errors in code." },
        { term: "Breakpoint", definition: "A point in the code where the execution pauses for debugging." },
        { term: "Syntax Error", definition: "An error caused by incorrect syntax in the code." },
        { term: "Logic Error", definition: "An error where the code runs but produces incorrect results." },
        { term: "Stack Trace", definition: "A report of the active stack frames at a certain point in time during execution." },
        { term: "Step Over", definition: "A debugging action that executes the next line of code without entering functions." }
    ],
    es: [
        { term: "Variable", definition: "Un contenedor para almacenar valores de datos." },
        { term: "Función", definition: "Un bloque de código que realiza una tarea específica." },
        { term: "Bucle", definition: "Una estructura de control que repite un bloque de código." },
        { term: "Lista", definition: "Una colección de elementos ordenados y modificables." },
        { term: "Diccionario", definition: "Una colección de pares clave-valor que no están ordenados y son modificables." },
        { term: "Tupla", definition: "Una colección de elementos ordenados e inmutables." },
        { term: "Clase", definition: "Un plano para crear objetos en Python." },
        { term: "Módulo", definition: "Un archivo que contiene código Python que se puede importar y reutilizar." },
        { term: "Excepción", definition: "Un error que ocurre durante la ejecución de un programa." },
        { term: "Depuración", definition: "El proceso de encontrar y corregir errores en el código." },
        { term: "Punto de interrupción", definition: "Un punto en el código donde la ejecución se detiene para depurar." },
        { term: "Error de sintaxis", definition: "Un error causado por una sintaxis incorrecta en el código." },
        { term: "Error de lógica", definition: "Un error donde el código se ejecuta pero produce resultados incorrectos." },
        { term: "Seguimiento de pila", definition: "Un informe de los marcos de pila activos en un momento dado durante la ejecución." },
        { term: "Paso a paso por procedimientos", definition: "Una acción de depuración que ejecuta la siguiente línea de código sin entrar en funciones." }
    ],
    hi: [
        { term: "चर", definition: "डेटा मानों को संग्रहीत करने के लिए एक कंटेनर।" },
        { term: "फ़ंक्शन", definition: "एक कोड का ब्लॉक जो एक विशिष्ट कार्य करता है।" },
        { term: "लूप", definition: "एक नियंत्रण संरचना जो कोड के एक ब्लॉक को दोहराती है।" },
        { term: "सूची", definition: "आइटमों का एक संग्रह जो क्रमबद्ध और परिवर्तनशील है।" },
        { term: "शब्दकोश", definition: "कुंजी-मान जोड़े का एक संग्रह जो अनियंत्रित और परिवर्तनशील है।" },
        { term: "टपल", definition: "आइटमों का एक संग्रह जो क्रमबद्ध और अपरिवर्तनीय है।" },
        { term: "क्लास", definition: "पायथन में ऑब्जेक्ट बनाने के लिए एक खाका।" },
        { term: "मॉड्यूल", definition: "एक फ़ाइल जिसमें पायथन कोड होता है जिसे आयात और पुन: उपयोग किया जा सकता है।" },
        { term: "अपवाद", definition: "एक त्रुटि जो प्रोग्राम के निष्पादन के दौरान होती है।" },
        { term: "डिबगिंग", definition: "कोड में त्रुटियों को ढूंढने और ठीक करने की प्रक्रिया।" },
        { term: "ब्रेकपॉइंट", definition: "कोड में एक बिंदु जहां निष्पादन डिबगिंग के लिए रुकता है।" },
        { term: "सिंटैक्स त्रुटि", definition: "कोड में गलत सिंटैक्स के कारण होने वाली त्रुटि।" },
        { term: "लॉजिक त्रुटि", definition: "एक त्रुटि जहां कोड चलता है लेकिन गलत परिणाम देता है।" },
        { term: "स्टैक ट्रेस", definition: "निष्पादन के दौरान एक निश्चित समय पर सक्रिय स्टैक फ्रेम की एक रिपोर्ट।" },
        { term: "स्टेप ओवर", definition: "एक डिबगिंग क्रिया जो फ़ंक्शन में प्रवेश किए बिना कोड की अगली पंक्ति को निष्पादित करती है।" }
    ],
    ta: [
        { term: "மாறி", definition: "தரவு மதிப்புகளை சேமிக்க ஒரு கொள்கலன்." },
        { term: "செயல்பாடு", definition: "ஒரு குறிப்பிட்ட பணியைச் செய்யும் குறியீட்டின் தொகுதி." },
        { term: "லூப்", definition: "ஒரு குறியீட்டு தொகுதியை மீண்டும் மீண்டும் செய்யும் ஒரு கட்டுப்பாட்டு அமைப்பு." },
        { term: "பட்டியல்", definition: "வரிசைப்படுத்தப்பட்ட மற்றும் மாற்றக்கூடிய உருப்படிகளின் தொகுப்பு." },
        { term: "அகராதி", definition: "விசை-மதிப்பு ஜோடிகளின் தொகுப்பு, வரிசையற்ற மற்றும் மாற்றக்கூடியது." },
        { term: "டூப்பிள்", definition: "வரிசைப்படுத்தப்பட்ட மற்றும் மாற்ற முடியாத உருப்படிகளின் தொகுப்பு." },
        { term: "வகுப்பு", definition: "பைத்தானில் பொருள்களை உருவாக்குவதற்கான ஒரு வரைபடம்." },
        { term: "தொகுதி", definition: "பைத்தான் குறியீட்டைக் கொண்ட ஒரு கோப்பு, இது இறக்குமதி செய்யப்பட்டு மீண்டும் பயன்படுத்தப்படலாம்." },
        { term: "விதிவிலக்கு", definition: "நிரல் இயக்கத்தின் போது ஏற்படும் ஒரு பிழை." },
        { term: "டிபக்கிங்", definition: "குறியீட்டில் உள்ள பிழைகளைக் கண்டறிந்து சரிசெய்யும் செயல்முறை." },
        { term: "ப்ரேக்பாயிண்ட்", definition: "குறியீட்டில் ஒரு புள்ளி, இயக்கம் டிபக்கிங் செய்ய நிறுத்தப்படும்." },
        { term: "சிண்டாக்ஸ் பிழை", definition: "குறியீட்டில் தவறான சிண்டாக்ஸால் ஏற்படும் பிழை." },
        { term: "லாஜிக் பிழை", definition: "குறியீடு இயங்கும் ஆனால் தவறான முடிவுகளைத் தரும் பிழை." },
        { term: "ஸ்டாக் ட்ரேஸ்", definition: "இயக்கத்தின் போது ஒரு குறிப்பிட்ட நேரத்தில் செயலில் உள்ள ஸ்டாக் பிரேம்களின் அறிக்கை." },
        { term: "ஸ்டெப் ஓவர்", definition: "செயல்பாடுகளில் நுழையாமல் குறியீட்டின் அடுத்த வரியை இயக்கும் டிபக்கிங் செயல்." }
    ]
};

let currentLanguage = 'en';
let currentCardIndex = 0;
let correctCount = 0;
let flipCount = 0; 

function updateCard() {
    const card = flashcards[currentLanguage][currentCardIndex];
    document.getElementById('front').textContent = card ? card.term : "No cards available";
    document.getElementById('back').textContent = card ? card.definition : "";
    document.getElementById('back').style.display = 'none';
}


function flash() {
    const back = document.getElementById('back');
    back.style.display = back.style.display === 'none' ? 'block' : 'none';
    if (back.style.display === 'block') {
        flipCount++; 
        document.getElementById('flipCount').textContent = flipCount;
    }
}

function nextCard() {
    const back = document.getElementById('back');
    if (back.style.display === 'none') {
       
        correctCount++;
        document.getElementById('correctCount').textContent = correctCount;
    }
    if (currentCardIndex < flashcards[currentLanguage].length - 1) {
        currentCardIndex++;
        updateCard();
    }
}

// Move to the previous card
function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        updateCard();
    }
}

function changeLanguage() {
    const select = document.querySelector('.lan-btn');
    currentLanguage = select.value;
    currentCardIndex = 0;
    updateCard();
}

function cardAdd() {
    const newTerm = document.getElementById('newTerm').value;
    const newDef = document.getElementById('newDef').value;

    if (newTerm && newDef) {
        flashcards[currentLanguage].push({ term: newTerm, definition: newDef });
        document.getElementById('newTerm').value = '';
        document.getElementById('newDef').value = '';
        updateCard();
    }
}


function emptyDeck() {
    for (const lang in flashcards) {
        flashcards[lang] = [];
    }
    currentCardIndex = 0;
    updateCard();
}

document.querySelector('.lan-btn').addEventListener('change', changeLanguage);

updateCard();
