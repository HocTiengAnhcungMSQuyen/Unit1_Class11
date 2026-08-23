document.addEventListener('DOMContentLoaded', () => {
    const gradeView = document.getElementById('grade-view');
    const unitView = document.getElementById('unit-view');
    const vocabView = document.getElementById('vocab-view');
    const pageTitle = document.getElementById('page-title');
    const backBtn = document.getElementById('back-btn');

    // --- 1. DANH SÁCH LỚP HỌC VÀ SỐ UNIT ---
    const gradesList = [
        { id: 6, name: "ENG FLYER", units: 12 }, // Đã đổi tên Lớp 6 thành ENG FLYER
        { id: 9, name: "ENG TEEN", units: 12 },
        { id: 11, name: "ENG HIGH SCHOOL", units: 10 },
    ];

    // --- 2. DỮ LIỆU TỪ VỰNG (word - pronunciation - type - meaning) ---
    const vocabData = {
        "11-1": [
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Antibiotic", "pronunciation": "/,æntibai'ɒtik/", "type": "N", "meaning": "Thuốc kháng sinh"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Food poisoning", "pronunciation": "/fuːd ˈpɔɪzənɪŋ/", "type": "N", "meaning": "Ngộ độc thức ăn"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Germ", "pronunciation": "/dʒɜːm/", "type": "N", "meaning": "Vi trùng"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Give up", "pronunciation": "/ɡɪv ʌp/", "type": "Ph. V", "meaning": "Từ bỏ"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Infection", "pronunciation": "/in'fek∫ən/", "type": "N", "meaning": "Bệnh lây nhiễm, sự lây nhiễm"},
            
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Ingredient", "pronunciation": "/in'gri:diənt/", "type": "N", "meaning": "Thành phần"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Life expectancy", "pronunciation": "/ˈlaɪf ɪkspektənsi/", "type": "N", "meaning": "Tuổi thọ"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Muscle", "pronunciation": "/'mʌsl/", "type": "N", "meaning": "Sức mạnh cơ bắp"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Nutrient", "pronunciation": "/ˈnjuːtriənt/", "type": "N", "meaning": "Chất dinh dưỡng"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Organism", "pronunciation": "/'ɔ:gənizəm/", "type": "N", "meaning": "Sinh vật, thực thể sống"},
            
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Press-up", "pronunciation": "/ˈpres ʌp/", "type": "N", "meaning": "Động tác chống đẩy"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Bacteria", "pronunciation": "/bæk'tiəriə/", "type": "N", "meaning": "Vi khuẩn"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Properly", "pronunciation": "/ˈprɒpəli/", "type": "Adv", "meaning": "Một cách điều độ, hợp lí"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Recipe", "pronunciation": "/'resəpi/", "type": "N", "meaning": "Công thức chế biến"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Regular", "pronunciation": "/'regjulə[r]/", "type": "A", "meaning": "Đều, đều đặn"},
            
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Spread", "pronunciation": "/spred/", "type": "N", "meaning": "Sự truyền bá, sự lan truyền"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Star jump", "pronunciation": "/stɑː(r) dʒʌmp/", "type": "Np", "meaning": "Động tác nhảy dang tay chân"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Strength", "pronunciation": "/streηθ/", "type": "N", "meaning": "Sức mạnh, sức"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Suffer", "pronunciation": "/ˈsʌfə(r)/", "type": "V", "meaning": "Chịu đựng"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Treatment", "pronunciation": "/'tri:tmənt/", "type": "N", "meaning": "Sự điều trị"},
            
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Tuberculosis", "pronunciation": "/tju:,bɜ:kjʊ'ləʊsis/", "type": "N", "meaning": "Bệnh lao"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Virus", "pronunciation": "/ˈvaɪrəs/", "type": "N", "meaning": "Vi-rút"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Balanced", "pronunciation": "/'bælənst/", "type": "A", "meaning": "Cân bằng, cân đối"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Work out", "pronunciation": "/wɜːk aʊt/", "type": "Ph. V", "meaning": "Tập thể dục"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Cut down on", "pronunciation": "/kʌt daʊn ɒn /", "type": "Ph. V", "meaning": "Cắt giảm"},
            
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Diameter", "pronunciation": "/dai'æmitə[r]/", "type": "N", "meaning": "Đường kính"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Disease", "pronunciation": "/di'zi:z/", "type": "N", "meaning": "Bệnh, bệnh tật"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Examine", "pronunciation": "/ig'zæmin/", "type": "V", "meaning": "Xem xét, nghiên cứu, khám bệnh"},
            {"topic": "UNIT 1: A LONG AND HEALTHY LIFE", "word": "Fitness", "pronunciation": "/'fitnis/", "type": "N", "meaning": "Sự mạnh khỏe, sự sung sức"},
        ]
    };

    let currentGrade = null;
    let currentUnit = null;
    let currentVocabList = [];
    let currentIndex = 0;

    // HIỂN THỊ DANH SÁCH LỚP
    function renderGrades() {
        pageTitle.style.display = 'block';
        pageTitle.textContent = 'Vui lòng chọn Lớp học';
        gradeView.classList.remove('hidden');
        unitView.classList.add('hidden');
        vocabView.classList.add('hidden');
        backBtn.classList.add('hidden');

        gradeView.innerHTML = '';
        gradesList.forEach(gradeObj => {
            const btn = document.createElement('button');
            btn.className = 'btn';
            btn.textContent = gradeObj.name;
            btn.onclick = () => showUnits(gradeObj);
            gradeView.appendChild(btn);
        });
    }

    // HIỂN THỊ DANH SÁCH UNIT
    function showUnits(gradeObj) {
        currentGrade = gradeObj;
        pageTitle.style.display = 'block';
        pageTitle.textContent = `${gradeObj.name} - Chọn Unit`;
        gradeView.classList.add('hidden');
        unitView.classList.remove('hidden');
        vocabView.classList.add('hidden');
        backBtn.classList.remove('hidden');

        unitView.innerHTML = '';
        const totalUnits = gradeObj.units || 10;

        for (let i = 1; i <= totalUnits; i++) {
            const btn = document.createElement('button');
            btn.className = 'btn';
            btn.textContent = `Unit ${i}`;
            btn.onclick = () => showVocab(gradeObj.id, i);
            unitView.appendChild(btn);
        }
    }

    // HIỂN THỊ FLASHCARD TỪ VỰNG
    function showVocab(gradeId, unit) {
        currentUnit = unit;
        pageTitle.style.display = 'none';
        
        gradeView.classList.add('hidden');
        unitView.classList.add('hidden');
        vocabView.classList.remove('hidden');
        backBtn.classList.remove('hidden');

        const key = `${gradeId}-${unit}`;
        currentVocabList = vocabData[key] || [
            { 
                topic: `${currentGrade ? currentGrade.name : 'Lớp ' + gradeId} - Unit ${unit}`, 
                word: "No Data", 
                pronunciation: "",
                type: "N", 
                meaning: "Chưa có từ vựng cho Unit này", 
                image: "images/anh-mac-dinh.jpg" 
            }
        ];

        currentIndex = 0;
        updateCard();
    }

    // CẬP NHẬT NỘI DUNG THẺ FLASHCARD
    window.updateCard = function() {
        if (!currentVocabList || currentVocabList.length === 0) return;
        const currentItem = currentVocabList[currentIndex];

        document.getElementById("topicText").textContent = currentItem.topic || `UNIT ${currentUnit}`;
        document.getElementById("wordText").textContent = currentItem.word;
        document.getElementById("pronunciationText").textContent = currentItem.pronunciation || '';
        document.getElementById("meaningText").textContent = `(${currentItem.type ? currentItem.type.toLowerCase() : 'n'}): ${currentItem.meaning}`;
        document.getElementById("counterText").textContent = `${currentIndex + 1} / ${currentVocabList.length}`;

        document.getElementById("prevBtn").disabled = (currentIndex === 0);
        document.getElementById("nextBtn").disabled = (currentIndex === currentVocabList.length - 1);
    };

    // PHÁT ÂM (Chỉ đọc thuộc tính word)
    window.playAudio = function() {
        if (!currentVocabList[currentIndex]) return;
        const word = currentVocabList[currentIndex].word;
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(word);
            utterance.lang = 'en-GB';
            utterance.rate = 0.9;
            window.speechSynthesis.speak(utterance);
        }
    };

    // CHUYỂN THẺ SAU / TRƯỚC
    window.nextCard = function() {
        if (currentIndex < currentVocabList.length - 1) {
            currentIndex++;
            updateCard();
        }
    };

    window.prevCard = function() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCard();
        }
    };

    // NÚT QUAY LẠI
    if (backBtn) {
        backBtn.onclick = () => {
            if (!vocabView.classList.contains('hidden')) {
                showUnits(currentGrade);
            } else if (!unitView.classList.contains('hidden')) {
                renderGrades();
            }
        };
    }

    // BẮT PHÍM MŨI TÊN VÀ SPACE
    document.addEventListener("keydown", function(event) {
        if (vocabView.classList.contains('hidden')) return;

        if (event.key === "ArrowRight") {
            nextCard();
        } else if (event.key === "ArrowLeft") {
            prevCard();
        } else if (event.key === " " || event.key === "Spacebar") {
            event.preventDefault();
            playAudio();
        }
    });

    // Bắt đầu ứng dụng
    renderGrades();
});