// Global application state variables
let currentStep = 1;
let wizardState = {};

// LocalStorage Keys
const STORAGE_STATE_KEY = "prompt_wizard_state";
const STORAGE_STEP_KEY = "prompt_wizard_step";

// Initial custom colors matching the user screenshot example
const defaultCustomColors = {
    primary: "#2a7d6e",
    accent: "#b8885a",
    background: "#ffffff",
    text: "#1e1e1e",
    secondary: "#f5f5f3"
};

// Initialization hook
window.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initStepper();
    loadProgress();
    initLogoAction();
});

// Initialize Stepper Nodes in the footer
function initStepper() {
    const stepperBar = document.getElementById('stepper-bar');
    if (!stepperBar) return;
    
    // Clear existing contents
    stepperBar.innerHTML = '';

    stepsConfig.forEach((step, idx) => {
        // Create Step element
        const node = document.createElement('div');
        node.className = "flex items-center gap-2 text-xs font-semibold select-none cursor-pointer";
        node.onclick = () => jumpToStep(step.id);

        const shortLabels = {
            1: "Type",
            2: "Style",
            3: "Colors",
            4: "Layout",
            5: "Content",
            6: "Features",
            7: "Prompt"
        };
        const label = shortLabels[step.id] || step.title;

        node.innerHTML = `
            <div id="step-dot-${step.id}" class="w-6 h-6 rounded-full flex items-center justify-center border font-bold transition-all duration-300">
                <span class="step-num-text">${step.id}</span>
                <svg class="step-check-svg w-3.5 h-3.5 text-[#0d0e10] hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="3">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
                </svg>
            </div>
            <span id="step-text-${step.id}" class="transition-colors duration-300 text-slate-500">${label}</span>
        `;

        stepperBar.appendChild(node);

        // Add line separator between steps
        if (idx < stepsConfig.length - 1) {
            const separator = document.createElement('div');
            separator.className = "h-[1px] w-8 bg-slate-800 transition-colors duration-300";
            separator.id = `step-sep-${step.id}`;
            stepperBar.appendChild(separator);
        }
    });
}

// STATE PERSISTENCE: Save option immediately to localStorage
function saveChoice(key, value) {
    wizardState[key] = value;
    localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(wizardState));
    updateStepperUI();
}

// Handle nested form field states
function handleFormInput(stepKey, field, val) {
    if (!wizardState[stepKey]) {
        wizardState[stepKey] = {};
    }
    wizardState[stepKey][field] = val;
    localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(wizardState));
}

// SESSION RESUMPTION: Load saved state from localStorage
function loadProgress() {
    const savedState = localStorage.getItem(STORAGE_STATE_KEY);
    const savedStep = localStorage.getItem(STORAGE_STEP_KEY);

    if (savedState) {
        try {
            wizardState = JSON.parse(savedState);
        } catch(e) {
            console.error("Error parsing saved state", e);
            wizardState = {};
        }
    } else {
        wizardState = {};
    }

    if (savedStep) {
        currentStep = parseInt(savedStep, 10);
        if (isNaN(currentStep) || currentStep < 1 || currentStep > stepsConfig.length) {
            currentStep = 1;
        }
    } else {
        currentStep = 1;
    }

    // Set custom colors default if not present
    if (!wizardState.custom_colors) {
        wizardState.custom_colors = { ...defaultCustomColors };
    }

    updateUI();
}

// RESET: Wipe state & restart wizard
function resetProgress() {
    if (confirm("Are you sure you want to start over? This will erase all selections.")) {
        localStorage.removeItem(STORAGE_STATE_KEY);
        localStorage.removeItem(STORAGE_STEP_KEY);
        wizardState = {
            custom_colors: { ...defaultCustomColors }
        };
        currentStep = 1;
        updateUI();
    }
}

// Update active step wizard elements
function updateUI() {
    const stepIndex = currentStep - 1;
    const step = stepsConfig[stepIndex];

    // 1. Title, description and pill
    document.getElementById('step-number-label').textContent = `Step ${step.id} of ${stepsConfig.length}`;
    document.getElementById('step-title').textContent = step.title;
    document.getElementById('step-description').textContent = step.subtitle || "";

    // 2. Render Step-Specific Fields
    renderStepFields(step);

    // 3. Update Stepper Footer Visual Indicators
    updateStepperUI();

    // 4. Update Navigation Buttons
    const btnBack = document.getElementById('btn-back');
    const btnNext = document.getElementById('btn-next');
    const nextText = document.getElementById('next-btn-text');

    if (currentStep === 1) {
        btnBack.style.visibility = 'hidden';
    } else {
        btnBack.style.visibility = 'visible';
    }

    // Adjust button text and styling on Step 7
    if (currentStep === stepsConfig.length) {
        nextText.textContent = "Copy Prompt";
        btnNext.className = "px-6 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-extrabold text-xs transition-all duration-300 shadow-md shadow-emerald-500/10";
        btnNext.onclick = copyPromptToClipboard;
    } else {
        nextText.textContent = "Next →";
        btnNext.className = "px-6 py-2 rounded-xl bg-[#2dd4bf] hover:bg-[#20bca7] text-slate-950 font-extrabold text-xs transition-all duration-350";
        btnNext.onclick = nextStep;
    }

    // Save active step step pointer
    localStorage.setItem(STORAGE_STEP_KEY, currentStep);
}

// Update Stepper footer timeline indicators
function updateStepperUI() {
    stepsConfig.forEach((step) => {
        const dot = document.getElementById(`step-dot-${step.id}`);
        const text = document.getElementById(`step-text-${step.id}`);
        const sep = document.getElementById(`step-sep-${step.id}`);
        if (!dot || !text) return;

        const numSpan = dot.querySelector('.step-num-text');
        const checkSvg = dot.querySelector('.step-check-svg');

        if (step.id < currentStep) {
            // Completed state
            dot.className = "w-6 h-6 rounded-full flex items-center justify-center border border-[#2dd4bf] bg-[#2dd4bf] text-slate-950 font-bold";
            numSpan.classList.add('hidden');
            checkSvg.classList.remove('hidden');
            text.className = "text-[#2dd4bf] font-bold";
            if (sep) sep.className = "h-[1px] w-8 bg-[#2dd4bf]";
        } else if (step.id === currentStep) {
            // Active state
            dot.className = "w-6 h-6 rounded-full flex items-center justify-center border border-[#2dd4bf] bg-[#0d0e10] text-[#2dd4bf] font-bold shadow-[0_0_15px_-3px_rgba(45,212,191,0.5)]";
            numSpan.classList.remove('hidden');
            checkSvg.classList.add('hidden');
            text.className = "text-[#2dd4bf] font-bold";
            if (sep) sep.className = "h-[1px] w-8 bg-slate-800";
        } else {
            // Pending state
            dot.className = "w-6 h-6 rounded-full flex items-center justify-center border border-slate-800 bg-[#0d0e10] text-slate-600 font-bold";
            numSpan.classList.remove('hidden');
            checkSvg.classList.add('hidden');
            text.className = "text-slate-600";
            if (sep) sep.className = "h-[1px] w-8 bg-slate-800";
        }
    });
}

let lastRenderedStepId = null;

// Render dynamic fields matching user layouts
function renderStepFields(step) {
    const container = document.getElementById('step-content');
    container.innerHTML = '';
    
    const savedValue = wizardState[step.key];
    const stepChanged = lastRenderedStepId !== step.id;
    lastRenderedStepId = step.id;
    const animationClass = stepChanged ? "animate-fade-in" : "";

    if (step.key === 'website_type') {
        const wrapper = document.createElement('div');
        wrapper.className = `space-y-8 ${animationClass} flex-1 flex flex-col text-sm`;

        // Prepend Custom Website Type Input
        const customTypeSection = document.createElement('div');
        customTypeSection.className = "space-y-3 pb-4 border-b border-slate-900/60";
        
        const predefinedLabels = step.categories.flatMap(cat => cat.options.map(opt => opt.label));
        const isCustomValue = savedValue && !predefinedLabels.includes(savedValue);
        const customText = isCustomValue ? savedValue : "";

        customTypeSection.innerHTML = `
            <div>
                <h3 class="text-xs font-extrabold text-slate-400 tracking-wider uppercase">Or Create a Custom Type</h3>
                <p class="text-[11px] text-slate-500 font-semibold mt-0.5">Type your own custom website type description if it is not in the list below</p>
            </div>
            <div class="flex items-center bg-[#161719] border border-[#242628] rounded-xl px-4.5 py-3.5 gap-3 max-w-xl w-full">
                <span class="text-lg">⚡</span>
                <input id="custom-website-type" type="text" value="${customText}" placeholder="e.g. Portfolio for AI Musicians, micro-SaaS landing page..." class="bg-transparent border-0 text-slate-100 placeholder-slate-700 text-sm w-full focus:outline-none font-semibold">
                <button onclick="applyCustomWebsiteType()" type="button" class="px-4 py-2 bg-[#2dd4bf] hover:bg-[#20bca7] text-slate-950 font-extrabold text-xs rounded-lg transition-colors whitespace-nowrap">
                    Apply Type
                </button>
            </div>
        `;
        wrapper.appendChild(customTypeSection);
        
        step.categories.forEach(cat => {
            const catSection = document.createElement('div');
            catSection.className = "space-y-3";
            catSection.innerHTML = `
                <div>
                    <h3 class="text-xs font-extrabold text-slate-400 tracking-wider uppercase">${cat.name}</h3>
                    ${cat.desc ? `<p class="text-[11px] text-slate-500 font-semibold mt-0.5">${cat.desc}</p>` : ''}
                </div>
            `;
            
            const grid = document.createElement('div');
            grid.className = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4";
            
            cat.options.forEach(opt => {
                const isActive = savedValue === opt.label;
                grid.innerHTML += `
                    <button onclick="saveChoice('${step.key}', '${opt.label}'); updateUI();" type="button" class="text-left p-5 rounded-2xl border transition-all duration-300 ${isActive ? 'bg-indigo-600/10 border-[#2dd4bf] text-[#2dd4bf] font-bold shadow-[0_0_20px_-3px_rgba(45,212,191,0.2)]' : 'bg-[#161719] border-[#242628] hover:border-slate-700 text-slate-350'} flex flex-col justify-between h-28 hover:scale-[1.01]">
                        <div class="flex items-center justify-between w-full">
                            <span class="text-2xl">${opt.icon}</span>
                            ${isActive ? '<span class="w-3 h-3 rounded-full bg-[#2dd4bf]"></span>' : '<span class="w-3 h-3 rounded-full border border-slate-800"></span>'}
                        </div>
                        <div class="mt-2">
                            <div class="font-extrabold text-slate-100 text-sm">${opt.label}</div>
                            <div class="text-[11px] text-slate-400 font-semibold truncate mt-0.5">${opt.desc}</div>
                        </div>
                    </button>
                `;
            });
            
            catSection.appendChild(grid);
            wrapper.appendChild(catSection);
        });
        container.appendChild(wrapper);

    } else if (step.key === 'design_style') {
        const wrapper = document.createElement('div');
        wrapper.className = `space-y-8 ${animationClass} flex-1 flex flex-col text-sm`;

        step.categories.forEach(cat => {
            const catSection = document.createElement('div');
            catSection.className = "space-y-3";
            catSection.innerHTML = `<h3 class="text-xs font-extrabold text-slate-400 tracking-wider uppercase">${cat.name}</h3>`;

            const grid = document.createElement('div');
            grid.className = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4";

            cat.options.forEach(opt => {
                const isActive = savedValue === opt.label;
                
                // Formatted Icon Block
                let iconBlock = `<span class="text-2xl flex-shrink-0 mt-0.5">${opt.icon}</span>`;
                if (opt.icon && opt.icon.length <= 2 && opt.icon !== "⬜" && opt.icon !== "◼" && opt.icon !== "⚪") {
                    iconBlock = `<span class="w-8 h-8 flex items-center justify-center font-black text-sm text-slate-350 bg-slate-850 rounded-lg flex-shrink-0 mt-0.5">${opt.icon}</span>`;
                }

                grid.innerHTML += `
                    <button onclick="saveChoice('${step.key}', '${opt.label}'); updateUI();" type="button" class="text-left p-5 rounded-2xl border transition-all duration-300 ${isActive ? 'bg-indigo-600/10 border-[#2dd4bf] text-[#2dd4bf] font-bold shadow-[0_0_20px_-3px_rgba(45,212,191,0.2)]' : 'bg-[#161719] border-[#242628] hover:border-slate-700 text-slate-350'} flex items-start gap-4 hover:scale-[1.01]">
                        ${iconBlock}
                        <div>
                            <div class="font-extrabold text-slate-100 text-sm">${opt.label}</div>
                            <div class="text-[11px] text-slate-400 font-semibold mt-1 leading-normal">${opt.desc}</div>
                        </div>
                    </button>
                `;
            });

            catSection.appendChild(grid);
            wrapper.appendChild(catSection);
        });

        container.appendChild(wrapper);

    } else if (step.type === 'color-picker') {
        const wrapper = document.createElement('div');
        wrapper.className = `space-y-8 ${animationClass} flex-1 flex flex-col text-sm`;

        // 1. Render Curated Categories (Horizontal bar layout matching Screenshot 1)
        step.categories.forEach(cat => {
            const catSection = document.createElement('div');
            catSection.className = "space-y-3.5";
            catSection.innerHTML = `<h3 class="text-xs font-extrabold text-slate-400 tracking-wider uppercase">${cat.name}</h3>`;

            const grid = document.createElement('div');
            grid.className = "grid grid-cols-2 sm:grid-cols-3 gap-4";

            cat.options.forEach(opt => {
                const isActive = savedValue === opt.label;
                
                // Construct swatches boxes HTML (Rounded top segments block)
                let swatchesHtml = `<div class="flex items-center rounded-lg overflow-hidden h-[22px] w-full border border-[#0d0e10]/60">`;
                opt.colors.forEach(col => {
                    swatchesHtml += `<span class="h-full flex-grow" style="background-color: ${col}"></span>`;
                });
                swatchesHtml += `</div>`;

                grid.innerHTML += `
                    <button onclick="saveChoice('${step.key}', '${opt.label}'); updateUI();" type="button" class="text-left p-4 rounded-2xl border transition-all duration-300 ${isActive ? 'bg-indigo-600/10 border-[#2dd4bf] text-[#2dd4bf] font-bold shadow-[0_0_20px_-3px_rgba(45,212,191,0.2)]' : 'bg-[#161719] border-[#242628] hover:border-slate-700 text-slate-350'} flex flex-col justify-between h-[105px] hover:scale-[1.01]">
                        ${swatchesHtml}
                        <span class="font-bold text-slate-200 mt-2.5 text-xs leading-tight truncate">${opt.label}</span>
                    </button>
                `;
            });

            catSection.appendChild(grid);
            wrapper.appendChild(catSection);
        });

        // 2. Custom Colors Form Section
        const customWrapper = document.createElement('div');
        customWrapper.className = "border-t border-slate-800/80 pt-8 mt-8 space-y-4";
        
        let initialColors = wizardState.custom_colors || defaultCustomColors;
        
        customWrapper.innerHTML = `
            <h3 class="text-xs font-extrabold text-slate-400 tracking-wider uppercase">Or enter your own custom colors</h3>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-4">
                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-slate-400">Primary</label>
                    <div class="flex items-center bg-[#161719] border border-[#242628] rounded-xl px-3 py-2.5 gap-2.5">
                        <input type="color" value="${initialColors.primary}" oninput="updateCustomColor('primary', this.value)" class="w-5 h-5 bg-transparent border-0 cursor-pointer p-0">
                        <input type="text" value="${initialColors.primary}" oninput="updateCustomColor('primary', this.value)" class="bg-transparent border-0 text-slate-100 placeholder-slate-750 text-xs w-full focus:outline-none uppercase font-mono">
                    </div>
                </div>
                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-slate-400">Accent</label>
                    <div class="flex items-center bg-[#161719] border border-[#242628] rounded-xl px-3 py-2.5 gap-2.5">
                        <input type="color" value="${initialColors.accent}" oninput="updateCustomColor('accent', this.value)" class="w-5 h-5 bg-transparent border-0 cursor-pointer p-0">
                        <input type="text" value="${initialColors.accent}" oninput="updateCustomColor('accent', this.value)" class="bg-transparent border-0 text-slate-100 placeholder-slate-750 text-xs w-full focus:outline-none uppercase font-mono">
                    </div>
                </div>
                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-slate-400">Background</label>
                    <div class="flex items-center bg-[#161719] border border-[#242628] rounded-xl px-3 py-2.5 gap-2.5">
                        <input type="color" value="${initialColors.background}" oninput="updateCustomColor('background', this.value)" class="w-5 h-5 bg-transparent border-0 cursor-pointer p-0">
                        <input type="text" value="${initialColors.background}" oninput="updateCustomColor('background', this.value)" class="bg-transparent border-0 text-slate-100 placeholder-slate-750 text-xs w-full focus:outline-none uppercase font-mono">
                    </div>
                </div>
                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-slate-400">Text</label>
                    <div class="flex items-center bg-[#161719] border border-[#242628] rounded-xl px-3 py-2.5 gap-2.5">
                        <input type="color" value="${initialColors.text}" oninput="updateCustomColor('text', this.value)" class="w-5 h-5 bg-transparent border-0 cursor-pointer p-0">
                        <input type="text" value="${initialColors.text}" oninput="updateCustomColor('text', this.value)" class="bg-transparent border-0 text-slate-100 placeholder-slate-750 text-xs w-full focus:outline-none uppercase font-mono">
                    </div>
                </div>
                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-slate-400">Secondary</label>
                    <div class="flex items-center bg-[#161719] border border-[#242628] rounded-xl px-3 py-2.5 gap-2.5">
                        <input type="color" value="${initialColors.secondary}" oninput="updateCustomColor('secondary', this.value)" class="w-5 h-5 bg-transparent border-0 cursor-pointer p-0">
                        <input type="text" value="${initialColors.secondary}" oninput="updateCustomColor('secondary', this.value)" class="bg-transparent border-0 text-slate-100 placeholder-slate-750 text-xs w-full focus:outline-none uppercase font-mono">
                    </div>
                </div>
            </div>
            <div class="flex justify-start">
                <button onclick="applyCustomColors()" type="button" class="px-6 py-3 rounded-xl border border-slate-800 bg-[#161719]/80 text-slate-350 hover:bg-slate-800 text-sm font-extrabold transition-colors mt-3">
                    Apply Custom Colors
                </button>
            </div>
        `;
        wrapper.appendChild(customWrapper);
        container.appendChild(wrapper);

    } else if (step.key === 'layout') {
        const wrapper = document.createElement('div');
        wrapper.className = `space-y-8 ${animationClass} flex-1 flex flex-col text-sm`;

        step.categories.forEach(cat => {
            const catSection = document.createElement('div');
            catSection.className = "space-y-3";
            catSection.innerHTML = `<h3 class="text-xs font-extrabold text-slate-400 tracking-wider uppercase">${cat.name}</h3>`;

            const grid = document.createElement('div');
            grid.className = "grid grid-cols-2 md:grid-cols-4 gap-4";

            // Multi-choice logic per category block
            const currentList = Array.isArray(savedValue) ? savedValue : (savedValue ? [savedValue] : []);

            cat.options.forEach(opt => {
                const isActive = currentList.includes(opt.label);
                
                grid.innerHTML += `
                    <button onclick="toggleLayoutSelection('${opt.label}')" type="button" class="text-left p-5 rounded-2xl border transition-all duration-300 ${isActive ? 'bg-indigo-600/10 border-[#2dd4bf] text-[#2dd4bf] font-bold shadow-[0_0_20px_-3px_rgba(45,212,191,0.2)]' : 'bg-[#161719] border-[#242628] hover:border-slate-700 text-slate-350'} flex flex-col justify-between min-h-24 hover:scale-[1.01]">
                        <div class="font-extrabold text-slate-100 text-sm">${opt.label}</div>
                        <div class="text-[11px] text-slate-400 font-semibold mt-2 leading-normal">${opt.desc}</div>
                    </button>
                `;
            });

            catSection.appendChild(grid);
            wrapper.appendChild(catSection);
        });

        container.appendChild(wrapper);

    } else if (step.key === 'content_details') {
        // Step 5: Content Details customized exact form layout renderer
        const wrapper = document.createElement('div');
        wrapper.className = `space-y-6 ${animationClass} flex-1 flex flex-col text-sm text-left`;

        const formState = savedValue || {};

        // Find fields dynamically from the configuration
        const websiteNameField = step.fields.find(f => f.key === 'website_name');
        const taglineField = step.fields.find(f => f.key === 'tagline');
        const descriptionField = step.fields.find(f => f.key === 'description');
        const toneField = step.fields.find(f => f.key === 'tone');
        const pagesField = step.fields.find(f => f.key === 'pages');
        const sectionsField = step.fields.find(f => f.key === 'sections');

        // 1. Business Name & Tagline (Side by Side Grid)
        const row1 = document.createElement('div');
        row1.className = "grid grid-cols-1 md:grid-cols-2 gap-4";
        row1.innerHTML = `
            <div class="flex flex-col gap-2">
                <label class="font-bold text-slate-400 text-xs">${websiteNameField ? websiteNameField.label : 'Website / Business Name'}</label>
                <input type="text" value="${formState.website_name || ''}" oninput="handleFormInput('content_details', 'website_name', this.value)" placeholder="${websiteNameField ? websiteNameField.placeholder : 'e.g. Starter Cafe'}" class="w-full px-4.5 py-3.5 rounded-xl bg-[#161719] border border-[#242628] text-slate-100 placeholder-slate-700 focus:outline-none focus:border-[#2dd4bf] transition-colors text-sm font-semibold">
            </div>
            <div class="flex flex-col gap-2">
                <label class="font-bold text-slate-400 text-xs">${taglineField ? taglineField.label : 'Tagline / Headline'}</label>
                <input type="text" value="${formState.tagline || ''}" oninput="handleFormInput('content_details', 'tagline', this.value)" placeholder="${taglineField ? taglineField.placeholder : 'e.g. Fresh coffee, warm vibes'}" class="w-full px-4.5 py-3.5 rounded-xl bg-[#161719] border border-[#242628] text-slate-100 placeholder-slate-700 focus:outline-none focus:border-[#2dd4bf] transition-colors text-sm font-semibold">
            </div>
        `;
        wrapper.appendChild(row1);

        // 2. Brief Description
        const row2 = document.createElement('div');
        row2.className = "flex flex-col gap-2";
        row2.innerHTML = `
            <label class="font-bold text-slate-400 text-xs">${descriptionField ? descriptionField.label : 'Brief Description (what is the site about?)'}</label>
            <textarea oninput="handleFormInput('content_details', 'description', this.value)" placeholder="${descriptionField ? descriptionField.placeholder : 'e.g. A modern cafe...'}" class="w-full h-28 px-4.5 py-3.5 rounded-xl bg-[#161719] border border-[#242628] text-slate-100 placeholder-slate-700 focus:outline-none focus:border-[#2dd4bf] transition-colors text-sm font-semibold resize-none leading-relaxed">${formState.description || ''}</textarea>
        `;
        wrapper.appendChild(row2);

        // 3. Tone / Voice (4 columns)
        if (toneField) {
            const toneSection = document.createElement('div');
            toneSection.className = "flex flex-col gap-2";
            toneSection.innerHTML = `<label class="font-bold text-slate-400 text-xs">${toneField.label}</label>`;

            const toneGrid = document.createElement('div');
            toneGrid.className = "grid grid-cols-2 md:grid-cols-4 gap-3";

            const toneVal = formState.tone || "";
            toneField.options.forEach(opt => {
                const isActive = Array.isArray(toneVal) ? toneVal.includes(opt.label) : toneVal === opt.label;
                toneGrid.innerHTML += `
                    <button onclick="toggleFormChipSelection('content_details', 'tone', '${opt.label}', false)" type="button" class="text-left p-4 rounded-xl border transition-all duration-300 ${isActive ? 'bg-indigo-600/10 border-[#2dd4bf] text-[#2dd4bf] font-bold shadow-[0_0_15px_-3px_rgba(45,212,191,0.15)]' : 'bg-[#161719] border-[#242628] text-slate-400 hover:border-slate-700'} flex flex-col justify-center min-h-[64px] hover:scale-[1.01]">
                        <div class="font-bold text-slate-200 text-xs">${opt.label}</div>
                        <div class="text-[10px] text-slate-400 mt-1 leading-normal">${opt.desc}</div>
                    </button>
                `;
            });
            toneSection.appendChild(toneGrid);
            wrapper.appendChild(toneSection);
        }

        // 4. Number of Pages (3 columns)
        if (pagesField) {
            const pagesSection = document.createElement('div');
            pagesSection.className = "flex flex-col gap-2";
            pagesSection.innerHTML = `<label class="font-bold text-slate-400 text-xs">${pagesField.label}</label>`;

            const pagesGrid = document.createElement('div');
            pagesGrid.className = "grid grid-cols-1 md:grid-cols-3 gap-3";

            const pagesVal = formState.pages || "";
            pagesField.options.forEach(opt => {
                const isActive = pagesVal === opt.label;
                pagesGrid.innerHTML += `
                    <button onclick="toggleFormChipSelection('content_details', 'pages', '${opt.label}', false)" type="button" class="text-left p-4 rounded-xl border transition-all duration-300 ${isActive ? 'bg-indigo-600/10 border-[#2dd4bf] text-[#2dd4bf] font-bold shadow-[0_0_15px_-3px_rgba(45,212,191,0.15)]' : 'bg-[#161719] border-[#242628] text-slate-400 hover:border-slate-700'} flex flex-col justify-center min-h-[64px] hover:scale-[1.01]">
                        <div class="font-bold text-slate-200 text-xs">${opt.label}</div>
                        <div class="text-[10px] text-slate-400 mt-1 leading-normal">${opt.desc}</div>
                    </button>
                `;
            });
            pagesSection.appendChild(pagesGrid);
            wrapper.appendChild(pagesSection);
        }

        // 5. Specific Sections
        if (sectionsField) {
            const row5 = document.createElement('div');
            row5.className = "flex flex-col gap-2";
            row5.innerHTML = `
                <label class="font-bold text-slate-400 text-xs">${sectionsField.label}</label>
                <input type="text" value="${formState.sections || ''}" oninput="handleFormInput('content_details', 'sections', this.value)" placeholder="${sectionsField.placeholder || 'e.g. Team, Testimonials'}" class="w-full px-4.5 py-3.5 rounded-xl bg-[#161719] border border-[#242628] text-slate-100 placeholder-slate-700 focus:outline-none focus:border-[#2dd4bf] transition-colors text-sm font-semibold">
            `;
            wrapper.appendChild(row5);
        }

        container.appendChild(wrapper);

    } else if (step.key === 'features_tech') {
        const wrapper = document.createElement('div');
        wrapper.className = `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 ${animationClass} flex-1 text-sm`;
        
        const currentList = Array.isArray(savedValue) ? savedValue : (savedValue ? [savedValue] : []);
        
        step.options.forEach(opt => {
            const isActive = currentList.includes(opt.label);
            wrapper.innerHTML += `
                <button onclick="toggleLayoutSelection('${opt.label}')" type="button" class="text-left p-4.5 rounded-2xl border transition-all duration-300 ${isActive ? 'bg-indigo-600/10 border-[#2dd4bf] text-[#2dd4bf] font-bold shadow-[0_0_15px_-3px_rgba(45,212,191,0.15)]' : 'bg-[#161719] border-[#242628] text-slate-400 hover:border-slate-700'} flex flex-col justify-between min-h-[72px] hover:scale-[1.01]">
                    <div class="font-extrabold text-slate-200 text-sm">${opt.label}</div>
                    <div class="text-[10px] text-slate-400 mt-1 leading-normal">${opt.desc}</div>
                </button>
            `;
        });
        container.appendChild(wrapper);

    } else if (step.type === 'display') {
        const wrapper = document.createElement('div');
        wrapper.className = `space-y-5 ${animationClass} flex-grow flex flex-col`;
        wrapper.innerHTML = `
            <div class="relative bg-slate-950/85 rounded-xl border border-slate-850 p-5 overflow-hidden flex-1 flex flex-col">
                <div class="absolute top-3.5 right-3.5 flex gap-2">
                    <button id="btn-reset-inline" onclick="resetProgress()" class="px-4.5 py-2.5 rounded-xl border border-slate-800 bg-[#161719] hover:bg-slate-800 text-slate-300 transition-all text-xs font-extrabold flex items-center gap-1.5">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                        <span>Reset All</span>
                    </button>
                    <button id="btn-copy-inline" onclick="copyPromptToClipboard()" class="px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-md transition-all text-xs font-extrabold flex items-center gap-1.5">
                        <svg id="copy-icon-inline" class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                        </svg>
                        <span id="copy-btn-text-inline">Copy</span>
                    </button>
                </div>
                <pre id="prompt-output-inline" class="text-slate-350 leading-relaxed overflow-x-auto whitespace-pre-wrap flex-grow pr-8" style="font-size: 15px; font-family: Arial, sans-serif;">Generating prompt from selections...</pre>
            </div>
        `;
        container.appendChild(wrapper);
        
        // Fetch from Flask api and update the text block
        triggerInlinePromptGeneration();
    }
}

// Custom Colors state helper
function updateCustomColor(field, val) {
    if (!wizardState.custom_colors) {
        wizardState.custom_colors = { ...defaultCustomColors };
    }
    wizardState.custom_colors[field] = val;
    
    // Dynamically update the color inputs in the UI
    const container = document.getElementById('step-content');
    const colorFields = container.querySelectorAll('input[type="color"]');
    const textFields = container.querySelectorAll('input[type="text"]');
    
    const fieldsOrder = ["primary", "accent", "background", "text", "secondary"];
    const idx = fieldsOrder.indexOf(field);
    if (idx !== -1) {
        if (colorFields[idx]) colorFields[idx].value = val;
        if (textFields[idx]) textFields[idx].value = val;
    }
    
    localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(wizardState));
}

// Custom Colors confirmation button click
function applyCustomColors() {
    saveChoice('color_scheme', 'Custom Brand Palette');
    alert("Custom colors applied! Your colors have been set as the website specification color scheme.");
    updateUI();
}

// Custom Website Type confirmation button click
function applyCustomWebsiteType() {
    const input = document.getElementById('custom-website-type');
    if (input) {
        const val = input.value.trim();
        if (val) {
            saveChoice('website_type', val);
            updateUI();
        } else {
            alert("Please enter a custom website type description.");
        }
    }
}

// Toggle multi-choice items in a step options array (Layout & Tech stack)
function toggleLayoutSelection(val) {
    const step = stepsConfig[currentStep - 1];
    let currentList = wizardState[step.key] || [];
    if (!Array.isArray(currentList)) {
        currentList = [currentList];
    }
    
    if (step.key === 'layout') {
        // Find which category this option belongs to
        let targetCategory = null;
        step.categories.forEach(cat => {
            if (cat.options.some(opt => opt.label === val)) {
                targetCategory = cat;
            }
        });
        
        if (targetCategory) {
            // Remove any existing selection in this category from currentList
            const categoryLabels = targetCategory.options.map(opt => opt.label);
            currentList = currentList.filter(item => !categoryLabels.includes(item));
        }
        
        // Add the new selected option
        currentList.push(val);
    } else {
        // Original multi-select behavior for step 6 features_tech
        if (currentList.includes(val)) {
            currentList = currentList.filter(item => item !== val);
        } else {
            currentList = [...currentList, val];
        }
    }
    
    saveChoice(step.key, currentList);
    renderStepFields(step);
}

// Handle dynamic chips/multichips in Step 5 content details form fields
function toggleFormChipSelection(stepKey, fieldKey, val, isMulti = false) {
    if (!wizardState[stepKey]) {
        wizardState[stepKey] = {};
    }
    
    if (isMulti) {
        let currentList = wizardState[stepKey][fieldKey] || [];
        if (!Array.isArray(currentList)) {
            currentList = [currentList];
        }
        if (currentList.includes(val)) {
            currentList = currentList.filter(item => item !== val);
        } else {
            currentList = [...currentList, val];
        }
        wizardState[stepKey][fieldKey] = currentList;
    } else {
        wizardState[stepKey][fieldKey] = val;
    }
    
    localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(wizardState));
    
    // Re-render
    const step = stepsConfig[currentStep - 1];
    renderStepFields(step);
}

// Stepper click jump navigation
function jumpToStep(stepId) {
    if (stepId === currentStep) return;
    
    if (stepId < currentStep) {
        currentStep = stepId;
        updateUI();
    } else {
        let canAdvance = true;
        for (let i = currentStep; i < stepId; i++) {
            const stepKey = stepsConfig[i - 1].key;
            if (i === 1 && (!wizardState[stepKey] || wizardState[stepKey] === "")) {
                alert("Please select a Website Type before skipping forward.");
                canAdvance = false;
                break;
            }
        }
        if (canAdvance) {
            currentStep = stepId;
            updateUI();
        }
    }
}

// Back Navigation
function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateUI();
    }
}

// Next Navigation
function nextStep() {
    const step = stepsConfig[currentStep - 1];
    const currentVal = wizardState[step.key];

    // Validation: Require Step 1 Website Type selection
    if (step.id === 1 && (!currentVal || currentVal === "")) {
        alert("Please select a Website Type to continue.");
        return;
    }
    // Validation: Require Step 2 Design Style selection
    if (step.id === 2 && (!currentVal || currentVal === "")) {
        alert("Please select a Design Style to continue.");
        return;
    }

    if (currentStep < stepsConfig.length) {
        currentStep++;
        updateUI();
    }
}

// Fetch prompt details from backend
function triggerInlinePromptGeneration() {
    const output = document.getElementById('prompt-output-inline');
    if (!output) return;

    fetch('/api/generate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(wizardState)
    })
    .then(response => {
        if (!response.ok) throw new Error("Server error during prompt compilation.");
        return response.json();
    })
    .then(data => {
        if (data.success) {
            output.textContent = data.prompt;
        } else {
            output.textContent = "Error: " + data.error;
        }
    })
    .catch(err => {
        output.textContent = "Failed to communicate with generator server: " + err.message;
    });
}

// Copy generated prompt to system clipboard
function copyPromptToClipboard() {
    const inlineOut = document.getElementById('prompt-output-inline');
    const promptText = inlineOut ? inlineOut.textContent : "";
    if (!promptText || promptText.startsWith("Generating")) return;

    navigator.clipboard.writeText(promptText).then(() => {
        const btnTextInline = document.getElementById('copy-btn-text-inline');
        const copyIconInline = document.getElementById('copy-icon-inline');
        
        const btnNext = document.getElementById('btn-next');
        const nextText = document.getElementById('next-btn-text');

        // Toggle success text states
        if (btnTextInline && copyIconInline) {
            btnTextInline.textContent = "Copied!";
            copyIconInline.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>`;
        }
        if (nextText) {
            nextText.textContent = "Copied Specification!";
        }

        // Show toast
        const toast = document.getElementById('copy-toast');
        toast.classList.remove('translate-y-20', 'opacity-0');
        
        setTimeout(() => {
            if (btnTextInline && copyIconInline) {
                btnTextInline.textContent = "Copy";
                copyIconInline.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>`;
            }
            if (nextText) {
                nextText.textContent = "Copy Prompt";
            }
            toast.classList.add('translate-y-20', 'opacity-0');
        }, 2000);
    }).catch(err => {
        console.error("Unable to copy to clipboard", err);
    });
}

// Day and Night Theme Toggling Function
function initThemeToggle() {
    const toggle = document.getElementById('toggle');
    if (!toggle) return;

    // Load from localStorage or default to dark (checked = true)
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        toggle.checked = false;
        updateThemeLabel(false);
    } else {
        document.body.classList.remove('light-mode');
        toggle.checked = true;
        updateThemeLabel(true);
    }

    toggle.addEventListener('change', (e) => {
        if (!e.target.checked) {
            document.body.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
            updateThemeLabel(false);
        } else {
            document.body.classList.remove('light-mode');
            localStorage.setItem('theme', 'dark');
            updateThemeLabel(true);
        }
        // Re-render UI elements to adjust their theme classes if needed
        updateUI();
    });
}

function updateThemeLabel(isDark) {
    const label = document.getElementById('theme-label');
    if (label) {
        label.textContent = isDark ? "Dark Mode" : "Light Mode";
    }
}

// Logo Click behavior: Scroll to top and navigate to Step 1
function initLogoAction() {
    const logo = document.getElementById('logo-container');
    if (!logo) return;
    
    logo.addEventListener('click', () => {
        // Go back to Step 1
        jumpToStep(1);
        // Scroll smoothly to the top of the viewport
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
