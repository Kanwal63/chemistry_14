document.addEventListener('DOMContentLoaded', () => {
    // --- Questions Data (Chapter 14: The Atmosphere) ---
    const questions_data = [
        // Composition of Atmosphere (1-10)
        { question: "What is the most abundant gas in the Earth's atmosphere?", urdu_question: "زمین کی فضا میں سب سے زیادہ پائی جانے والی گیس کون سی ہے؟", options: ["Oxygen", "Argon", "Nitrogen", "Carbon Dioxide"], answer: "Nitrogen" },
        { question: "What percentage of the atmosphere is composed of oxygen?", urdu_question: "فضا کا کتنا فیصد حصہ آکسیجن پر مشتمل ہے؟", options: ["78.09%", "20.94%", "0.93%", "0.03%"], answer: "20.94%" },
        { question: "Which gas is the third most abundant in dry air?", urdu_question: "خشک ہوا میں تیسری سب سے زیادہ پائی جانے والی گیس کون سی ہے؟", options: ["Nitrogen", "Oxygen", "Carbon Dioxide", "Argon"], answer: "Argon" },
        { question: "The envelope of different gases around the Earth is called:", urdu_question: "زمین کے گرد مختلف گیسوں کے غلاف کو کیا کہتے ہیں؟", options: ["Hydrosphere", "Lithosphere", "Atmosphere", "Biosphere"], answer: "Atmosphere" },
        { question: "Which two gases play a significant role in absorbing infrared radiation and warming the atmosphere?", urdu_question: "کون سی دو گیسیں انفراریڈ تابکاری کو جذب کرنے اور فضا کو گرم کرنے میں اہم کردار ادا کرتی ہیں؟", options: ["Nitrogen and Oxygen", "Argon and Neon", "Carbon Dioxide and Water Vapour", "Helium and Hydrogen"], answer: "Carbon Dioxide and Water Vapour" },
        { question: "About 99% of the atmospheric mass lies within how many kilometers of the Earth's surface?", urdu_question: "فضائی کمیت کا تقریباً 99 فیصد حصہ زمین کی سطح سے کتنے کلومیٹر کے اندر واقع ہے؟", options: ["10 km", "30 km", "50 km", "100 km"], answer: "30 km" },
        { question: "The percentage of Carbon Dioxide in the atmosphere by volume is approximately:", urdu_question: "فضا میں کاربن ڈائی آکسائیڈ کا حجم کے لحاظ سے فیصد تقریباً کتنا ہے؟", options: ["1%", "0.93%", "0.03%", "21%"], answer: "0.03%" },
        { question: "Which of these is NOT considered one of the four natural systems of Earth?", urdu_question: "ان میں سے کسے زمین کے چار قدرتی نظاموں میں سے ایک نہیں سمجھا جاتا؟", options: ["Lithosphere", "Hydrosphere", "Atmosphere", "Asthenosphere"], answer: "Asthenosphere" },
        { question: "Heat energy radiated from the Earth's surface has a _______ wavelength compared to incoming sunlight.", urdu_question: "زمین کی سطح سے خارج ہونے والی حرارتی توانائی کی طول موج آنے والی سورج کی روشنی کے مقابلے میں _______ ہوتی ہے۔", options: ["shorter", "longer", "equal", "variable"], answer: "longer" },
        { question: "The concentration of gases in the atmosphere generally _______ with an increase in altitude.", urdu_question: "فضا میں گیسوں کا ارتکاز عام طور پر بلندی میں اضافے کے ساتھ _______ ہوتا ہے۔", options: ["increases", "decreases", "remains constant", "fluctuates randomly"], answer: "decreases" },

        // Layers of Atmosphere (11-25)
        { question: "The lowest layer of the atmosphere, extending up to 12 km, is called the:", urdu_question: "فضا کی سب سے نچلی تہہ، جو 12 کلومیٹر تک پھیلی ہوئی ہے، کیا کہلاتی ہے؟", options: ["Stratosphere", "Mesosphere", "Troposphere", "Thermosphere"], answer: "Troposphere" },
        { question: "In which layer of the atmosphere do all weather phenomena occur?", urdu_question: "فضا کی کس تہہ میں تمام موسمی مظاہر وقوع پذیر ہوتے ہیں؟", options: ["Stratosphere", "Mesosphere", "Troposphere", "Exosphere"], answer: "Troposphere" },
        { question: "What happens to the temperature in the Troposphere as altitude increases?", urdu_question: "ٹروپوسفیئر میں بلندی بڑھنے کے ساتھ درجہ حرارت کا کیا ہوتا ہے؟", options: ["It increases", "It decreases", "It remains constant", "It increases then decreases"], answer: "It decreases" },
        { question: "The layer of the atmosphere that contains the ozone layer is the:", urdu_question: "فضا کی وہ تہہ جس میں اوزون کی تہہ موجود ہے، وہ ہے:", options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], answer: "Stratosphere" },
        { question: "Why does the temperature increase in the Stratosphere with increasing altitude?", urdu_question: "اسٹریٹوسفیئر میں بلندی بڑھنے کے ساتھ درجہ حرارت کیوں بڑھتا ہے؟", options: ["Due to high pressure", "Due to the absorption of UV radiation by ozone", "Because it is closer to the sun", "Due to volcanic activity"], answer: "Due to the absorption of UV radiation by ozone" },
        { question: "The Stratosphere extends from approximately 12 km to:", urdu_question: "اسٹریٹوسفیئر تقریباً 12 کلومیٹر سے _______ تک پھیلا ہوا ہے۔", options: ["30 km", "50 km", "85 km", "120 km"], answer: "50 km" },
        { question: "The layer above the Stratosphere, extending up to 85 km, is the:", urdu_question: "اسٹریٹوسفیئر سے اوپر کی تہہ، جو 85 کلومیٹر تک پھیلی ہوئی ہے، وہ ہے:", options: ["Troposphere", "Exosphere", "Mesosphere", "Thermosphere"], answer: "Mesosphere" },
        { question: "In which layer does the temperature decrease to as low as -93°C?", urdu_question: "کس تہہ میں درجہ حرارت کم ہو کر -93°C تک پہنچ جاتا ہے؟", options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], answer: "Mesosphere" },
        { question: "The uppermost layer of the atmosphere is the:", urdu_question: "فضا کی سب سے اوپری تہہ کون سی ہے؟", options: ["Stratosphere", "Mesosphere", "Thermosphere", "Troposphere"], answer: "Thermosphere" },
        { question: "What is the temperature trend in the Thermosphere?", urdu_question: "تھرموسفیئر میں درجہ حرارت کا رجحان کیا ہے؟", options: ["It decreases", "It remains constant", "It increases upwards", "It decreases then increases"], answer: "It increases upwards" },
        { question: "The ozone layer is most concentrated at an altitude of about:", urdu_question: "اوزون کی تہہ سب سے زیادہ کس بلندی پر مرتکز ہے؟", options: ["10 km", "25-30 km", "50-60 km", "80-90 km"], answer: "25-30 km" },
        { question: "Ozone is formed in the stratosphere by the reaction of:", urdu_question: "اوزون اسٹریٹوسفیئر میں کس کے رد عمل سے بنتی ہے؟", options: ["O₂ with UV light", "O with O₂", "N₂ with O₂", "O₃ with UV light"], answer: "O with O₂" },
        { question: "The formation of ozone from oxygen is an _______ reaction.", urdu_question: "آکسیجن سے اوزون کی تشکیل ایک _______ رد عمل ہے۔", options: ["endothermic", "exothermic", "neutral", "physical"], answer: "exothermic" },
        { question: "Which layer is responsible for protecting life on Earth from harmful UV radiation?", urdu_question: "زمین پر زندگی کو نقصان دہ UV تابکاری سے بچانے کے لیے کون سی تہہ ذمہ دار ہے؟", options: ["Troposphere", "Ozone Layer", "Mesosphere", "Ionosphere"], answer: "Ozone Layer" },
        { question: "Almost all aircraft fly in which region to avoid weather disturbances?", urdu_question: "موسمی خرابی سے بچنے کے لیے تقریباً تمام ہوائی جہاز کس خطے میں پرواز کرتے ہیں؟", options: ["Mesosphere", "Thermosphere", "Troposphere", "Stratosphere"], answer: "Troposphere" },
        
        // Pollutants and Acid Rain (26-45)
        { question: "A harmful substance present in the air is called an:", urdu_question: "ہوا میں موجود نقصان دہ مادے کو کیا کہتے ہیں؟", options: ["Contaminant", "Air pollutant", "Greenhouse gas", "Allotrope"], answer: "Air pollutant" },
        { question: "Pollutants emitted directly from a source, like CO from car exhaust, are called:", urdu_question: "براہ راست کسی ذریعہ سے خارج ہونے والے آلودگی، جیسے کار کے ایگزاسٹ سے CO، کیا کہلاتے ہیں؟", options: ["Secondary pollutants", "Primary pollutants", "Tertiary pollutants", "Natural pollutants"], answer: "Primary pollutants" },
        { question: "Which of the following is a secondary pollutant?", urdu_question: "مندرجہ ذیل میں سے کون سا ایک ثانوی آلودگی ہے؟", options: ["SO₂", "CO", "NO", "H₂SO₄ (Sulphuric acid)"], answer: "H₂SO₄ (Sulphuric acid)" },
        { question: "The major source of CO and CO₂ emissions is:", urdu_question: "CO اور CO₂ کے اخراج کا سب سے بڑا ذریعہ کیا ہے؟", options: ["Volcanic eruptions", "Decomposition of organic matter", "Combustion of fossil fuels", "Photosynthesis"], answer: "Combustion of fossil fuels" },
        { question: "The phenomenon where CO₂ traps heat in the atmosphere is called the:", urdu_question: "وہ مظہر جس میں CO₂ فضا میں حرارت کو قید کرتی ہے، کیا کہلاتا ہے؟", options: ["Ozone effect", "Greenhouse effect", "Pollution effect", "Inversion effect"], answer: "Greenhouse effect" },
        { question: "Increased concentration of greenhouse gases in the atmosphere is causing:", urdu_question: "فضا میں گرین ہاؤس گیسوں کے بڑھتے ہوئے ارتکاز کی وجہ سے کیا ہو رہا ہے؟", options: ["Global cooling", "Ozone layer formation", "Global warming", "Acid rain reduction"], answer: "Global warming" },
        { question: "Which gas is highly poisonous because it binds strongly with hemoglobin?", urdu_question: "کون سی گیس انتہائی زہریلی ہے کیونکہ یہ ہیموگلوبن کے ساتھ مضبوطی سے جڑ جاتی ہے؟", options: ["CO₂", "CO", "SO₂", "NO₂"], answer: "CO" },
        { question: "Normal rainwater is weakly acidic due to dissolved:", urdu_question: "عام بارش کا پانی کس کے حل ہونے کی وجہ سے کمزور تیزابی ہوتا ہے؟", options: ["SO₂", "NO₂", "CO₂", "O₃"], answer: "CO₂" },
        { question: "The pH of acid rain is typically:", urdu_question: "تیزابی بارش کا pH عام طور پر ہوتا ہے:", options: ["Around 7", "Above 7", "Around 5.6", "Below 5.6 (around 4)"], answer: "Below 5.6 (around 4)" },
        { question: "Acid rain is formed when _______ react with water in the atmosphere.", urdu_question: "تیزابی بارش تب بنتی ہے جب _______ فضا میں پانی کے ساتھ رد عمل کرتے ہیں۔", options: ["CO and CO₂", "Oxides of sulphur and nitrogen", "Ozone and CFCs", "Methane and ammonia"], answer: "Oxides of sulphur and nitrogen" },
        { question: "Which of these is an effect of acid rain?", urdu_question: "ان میں سے کون سا تیزابی بارش کا ایک اثر ہے؟", options: ["It increases soil fertility", "It repairs marble buildings", "It damages buildings and aquatic life", "It cleans the air"], answer: "It damages buildings and aquatic life" },
        { question: "Which pollutant is mainly responsible for damaging marble buildings like the Taj Mahal?", urdu_question: "تاج محل جیسی سنگ مرمر کی عمارتوں کو نقصان پہنچانے کا بنیادی ذمہ دار کون سا آلودگی ہے؟", options: ["CO", "Ozone", "SO₂", "Methane"], answer: "SO₂" },
        { question: "What is the pH of normal, unpolluted rain?", urdu_question: "عام، غیر آلودہ بارش کا pH کیا ہوتا ہے؟", options: ["7.0", "About 5.6", "4.0", "8.2"], answer: "About 5.6" },
        { question: "A major effect of global warming is:", urdu_question: "گلوبل وارمنگ کا ایک بڑا اثر ہے:", options: ["Formation of new glaciers", "Decrease in sea levels", "Melting of glaciers and rising sea levels", "Increase in ozone layer thickness"], answer: "Melting of glaciers and rising sea levels" },
        { question: "The main source of sulphur-containing compounds in the atmosphere is from:", urdu_question: "فضا میں سلفر پر مشتمل مرکبات کا بنیادی ذریعہ ہے:", options: ["Volcanoes", "Burning of fossil fuels", "Forest fires", "Bacterial decay"], answer: "Burning of fossil fuels" },
        { question: "Oxides of nitrogen (NOx) are produced by lightning and:", urdu_question: "نائٹروجن کے آکسائیڈز (NOx) آسمانی بجلی اور کس سے پیدا ہوتے ہیں؟", options: ["Plant respiration", "Combustion of fuels at high temperatures", "Photosynthesis", "Evaporation of sea water"], answer: "Combustion of fuels at high temperatures" },
        { question: "Acid rain leaches toxic _______ from the soil into rivers and lakes.", urdu_question: "تیزابی بارش مٹی سے زہریلے _______ کو دریاؤں اور جھیلوں میں بہا لے جاتی ہے۔", options: ["Nutrients", "Heavy metals", "Oxygen", "Organic matter"], answer: "Heavy metals" },
        { question: "Catalytic converters in cars are designed to:", urdu_question: "کاروں میں کیٹالیٹک کنورٹرز کس لیے بنائے گئے ہیں؟", options: ["Increase fuel efficiency", "Convert harmful pollutants to less harmful substances", "Cool the engine", "Increase engine noise"], answer: "Convert harmful pollutants to less harmful substances" },
        { question: "Primary pollutants are the waste products from combustion and ______.", urdu_question: "بنیادی آلودگی دہن اور ______ سے پیدا ہونے والے فضلہ ہیں۔", options: ["photosynthesis", "organic matter decay", "respiration", "evaporation"], answer: "organic matter decay" },
        { question: "Which secondary pollutant is a major component of photochemical smog?", urdu_question: "کون سا ثانوی آلودگی فوٹو کیمیکل اسموگ کا ایک بڑا جزو ہے؟", options: ["SO₂", "CO", "Ozone (O₃)", "NO"], answer: "Ozone (O₃)" },

        // Ozone Depletion (46-60)
        { question: "Ozone is an allotropic form of which element?", urdu_question: "اوزون کس عنصر کی ایک ایلوٹروپک شکل ہے؟", options: ["Nitrogen", "Carbon", "Oxygen", "Sulphur"], answer: "Oxygen" },
        { question: "The chemical formula for ozone is:", urdu_question: "اوزون کا کیمیائی فارمولا ہے:", options: ["O", "O₂", "O₃", "O₄"], answer: "O₃" },
        { question: "What are chlorofluorocarbons (CFCs) commonly used for?", urdu_question: "کلورو فلورو کاربنز (CFCs) عام طور پر کس لیے استعمال ہوتے ہیں؟", options: ["As fuel", "As fertilizers", "As refrigerants", "As pesticides"], answer: "As refrigerants" },
        { question: "How do CFCs cause ozone depletion?", urdu_question: "CFCs اوزون کی کمی کا سبب کیسے بنتے ہیں؟", options: ["They react with oxygen", "They produce chlorine free radicals that destroy ozone", "They absorb UV radiation directly", "They cool down the stratosphere"], answer: "They produce chlorine free radicals that destroy ozone" },
        { question: "The depletion or thinning of the ozone layer is commonly known as the:", urdu_question: "اوزون کی تہہ کی کمی یا پتلا ہونا عام طور پر کس نام سے جانا جاتا ہے؟", options: ["Greenhouse effect", "Ozone hole", "Acid rain", "Global warming"], answer: "Ozone hole" },
        { question: "A single chlorine free radical can destroy how many ozone molecules?", urdu_question: "ایک کلورین فری ریڈیکل کتنے اوزون مالیکیولز کو تباہ کر سکتا ہے؟", options: ["A few", "Hundreds", "Thousands", "Many lacs (hundreds of thousands)"], answer: "Many lacs (hundreds of thousands)" },
        { question: "The main consequence of ozone layer depletion is an increase in:", urdu_question: "اوزون کی تہہ کی کمی کا بنیادی نتیجہ کس میں اضافہ ہے؟", options: ["Infrared radiation", "Visible light", "Harmful ultraviolet (UV) radiation", "Radio waves"], answer: "Harmful ultraviolet (UV) radiation" },
        { question: "Increased UV radiation reaching the Earth can cause:", urdu_question: "زمین تک پہنچنے والی بڑھی ہوئی UV تابکاری کا سبب بن سکتی ہے:", options: ["Increased crop yields", "Skin cancer and infectious diseases", "Global cooling", "Stronger buildings"], answer: "Skin cancer and infectious diseases" },
        { question: "Over which continent was the ozone hole first noticed?", urdu_question: "اوزون ہول سب سے پہلے کس براعظم پر دیکھا گیا تھا؟", options: ["Asia", "Europe", "North America", "Antarctica"], answer: "Antarctica" },
        { question: "The ozone layer is beneficial for life because it acts as a:", urdu_question: "اوزون کی تہہ زندگی کے لیے فائدہ مند ہے کیونکہ یہ ایک _______ کے طور پر کام کرتی ہے۔", options: ["Source of oxygen", "Shield against UV rays", "Source of heat", "Weather regulator"], answer: "Shield against UV rays" },
        { question: "What breaks the C-Cl bond in CFCs in the stratosphere?", urdu_question: "اسٹریٹوسفیئر میں CFCs میں C-Cl بانڈ کو کیا توڑتا ہے؟", options: ["Visible light", "Infrared radiation", "High pressure", "Ultraviolet radiation"], answer: "Ultraviolet radiation" },
        { question: "The reaction O₃ + Cl → ClO + O₂ is a step in the:", urdu_question: "رد عمل O₃ + Cl → ClO + O₂ کس کا ایک مرحلہ ہے؟", options: ["Formation of ozone", "Destruction of ozone by chlorine", "Formation of acid rain", "Greenhouse effect"], answer: "Destruction of ozone by chlorine" },
        { question: "Which of these is NOT an effect of ozone depletion?", urdu_question: "ان میں سے کون سا اوزون کی کمی کا اثر نہیں ہے؟", options: ["Disruption of food chains", "Changes in wind patterns", "Increased cases of malaria", "Strengthening of the greenhouse effect"], answer: "Strengthening of the greenhouse effect" },
        { question: "The temperature in the stratosphere is higher than the upper troposphere because of:", urdu_question: "اسٹریٹوسفیئر میں درجہ حرارت بالائی ٹروپوسفیئر سے زیادہ ہوتا ہے، کس کی وجہ سے؟", options: ["Heat from the Earth", "Ozone absorbing UV radiation", "High concentration of CO₂", "Low air pressure"], answer: "Ozone absorbing UV radiation" },
        { question: "The process of treating waste by burning at high temperatures is called:", urdu_question: "فضلہ کو بلند درجہ حرارت پر جلا کر ٹھکانے لگانے کے عمل کو کیا کہتے ہیں؟", options: ["Composting", "Landfilling", "Recycling", "Incineration"], answer: "Incineration" },
    ];


    // DOM Elements
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const startBtn = document.getElementById('start-btn');
    const nameEntry = document.getElementById('name_entry');
    const phoneEntry = document.getElementById('phone_entry');
    const welcomeMessage = document.getElementById('welcome-message');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const optionButtons = optionsContainer.getElementsByClassName('option-btn');
    const feedbackLabel = document.getElementById('feedback-label');

    // Modal elements
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = document.querySelector('.close-button');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    // Quiz State
    let currentQuestionIndex = 0;
    let score = 0;
    let correctAnswersCount = 0;
    let incorrectAnswersCount = 0;
    let userName = '';
    let phoneNumber = '';
    let shuffledQuestions = [];
    let questionTimer;

    // --- Functions ---

    function startQuiz() {
        userName = nameEntry.value.trim();
        phoneNumber = phoneEntry.value.trim();

        if (userName === "" || phoneNumber === "") {
            alert("Please enter both your name and phone number.");
            return;
        }

        loginScreen.style.display = 'none';
        quizScreen.style.display = 'flex';
        welcomeMessage.textContent = `Welcome, ${userName}!`;
        
        // Reset and start quiz
        currentQuestionIndex = 0;
        score = 0;
        correctAnswersCount = 0;
        incorrectAnswersCount = 0;
        scoreLabel.textContent = `Score: 0`;
        shuffledQuestions = [...questions_data].sort(() => Math.random() - 0.5);
        
        displayQuestion();
    }

    function displayQuestion() {
        // Clear previous feedback and styles
        feedbackLabel.textContent = '';
        feedbackLabel.className = '';
        Array.from(optionButtons).forEach(btn => {
            btn.disabled = false;
            btn.className = 'option-btn';
        });

        if (currentQuestionIndex >= shuffledQuestions.length) {
            showFinalResults();
            return;
        }

        progressLabel.textContent = `Question: ${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
        const qData = shuffledQuestions[currentQuestionIndex];
        
        questionEng.textContent = qData.question;
        questionUrdu.textContent = qData.urdu_question;

        const options = [...qData.options].sort(() => Math.random() - 0.5);
        for (let i = 0; i < optionButtons.length; i++) {
            optionButtons[i].textContent = options[i];
            optionButtons[i].onclick = () => checkAnswer(options[i]);
        }
    }

    function checkAnswer(selectedOption) {
        clearTimeout(questionTimer);
        Array.from(optionButtons).forEach(btn => btn.disabled = true);

        const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;

        if (selectedOption === correctAnswer) {
            score += 5;
            correctAnswersCount++;
            feedbackLabel.textContent = "Correct!";
            feedbackLabel.className = 'correct';
        } else {
            incorrectAnswersCount++;
            feedbackLabel.textContent = `Wrong! Correct answer: ${correctAnswer}`;
            feedbackLabel.className = 'wrong';
        }
        
        // Highlight answers
        Array.from(optionButtons).forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
            } else if (btn.textContent === selectedOption) {
                btn.classList.add('wrong');
            }
        });

        scoreLabel.textContent = `Score: ${score}`;
        questionTimer = setTimeout(nextQuestion, 3000);
    }

    function nextQuestion() {
        currentQuestionIndex++;
        displayQuestion();
    }

    function showFinalResults() {
        const totalQuestions = shuffledQuestions.length;
        const totalPossibleScore = totalQuestions * 5;
        const message = `Quiz Complete, ${userName}!\n\n` +
                        `Your Final Score: ${score} / ${totalPossibleScore}\n` +
                        `تمام سوالات مکمل ہو چکے ہیں! آپ کا ریکارڈ محفوظ کر لیا گیا ہے۔`;
        alert(message);
        
        // Go back to login screen
        quizScreen.style.display = 'none';
        loginScreen.style.display = 'block';
    }

    function showRecord() {
        const attempted = currentQuestionIndex;
        const percentage = attempted > 0 ? (score / (attempted * 5)) * 100 : 0;

        document.getElementById('record-name').textContent = `Player Name: ${userName}`;
        document.getElementById('record-phone').textContent = `Phone Number: ${phoneNumber}`;
        document.getElementById('record-attempted').textContent = `Questions Attempted: ${attempted}`;
        document.getElementById('record-correct').textContent = `Correct Answers: ${correctAnswersCount}`;
        document.getElementById('record-incorrect').textContent = `Incorrect Answers: ${incorrectAnswersCount}`;
        document.getElementById('record-score').textContent = `Current Score: ${score}`;
        document.getElementById('record-percentage').textContent = `Percentage Score: ${percentage.toFixed(2)}%`;
        
        recordModal.style.display = 'block';
    }

    function printRecord() {
        const attempted = currentQuestionIndex;
        const percentage = attempted > 0 ? (score / (attempted * 5)) * 100 : 0;
        
        const fileContent = `--- Player Quiz Record ---\n` +
            `Player Name: ${userName}\n` +
            `Phone Number: ${phoneNumber}\n` +
            `--------------------------\n` +
            `Chapter: The Atmosphere\n` +
            `Questions Attempted: ${attempted}\n` +
            `Correct Answers: ${correctAnswersCount}\n` +
            `Incorrect Answers: ${incorrectAnswersCount}\n` +
            `Final Score: ${score}\n` +
            `Percentage: ${percentage.toFixed(2)}%\n` +
            `--------------------------\n`;
            
        const blob = new Blob([fileContent], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${userName}_Atmosphere_Record.txt`;
        link.click();
        URL.revokeObjectURL(link.href);
    }


    // --- Event Listeners ---
    startBtn.addEventListener('click', startQuiz);
    viewRecordBtn.addEventListener('click', showRecord);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });
});