// script.js

// Models data
const models = {
    'Dropshipping or Affiliate Marketing': {
        explanation: 'With low budget and beginner experience, starting with dropshipping or affiliate marketing allows you to test the waters without significant upfront costs.',
        pros: ['Low startup costs', 'No inventory management', 'Flexible and scalable'],
        cons: ['Lower profit margins', 'Dependence on suppliers/partners', 'Competition is high']
    },
    'Print-on-demand or niche store': {
        explanation: 'Medium budget suits print-on-demand or niche stores where you can invest in marketing and tools without full inventory.',
        pros: ['Moderate investment', 'Customizable products', 'Niche focus reduces competition'],
        cons: ['Quality control challenges', 'Dependency on print providers', 'Slower initial growth']
    },
    'Own brand / full e-commerce business': {
        explanation: 'High budget and expert experience enable building your own brand with full control over products and operations.',
        pros: ['High profit potential', 'Brand control', 'Long-term scalability'],
        cons: ['High initial costs', 'Requires expertise', 'Risk of failure']
    },
    'Digital services or agency model': {
        explanation: 'For service-based businesses, offering digital services or running an agency leverages your skills without physical products.',
        pros: ['Low overhead costs', 'High margins', 'Scalable with team growth'],
        cons: ['Client-dependent', 'Service delivery challenges', 'Intangible offerings']
    }
};

// Function to get recommendation
function getRecommendation(budget, businessType, risk, experience) {
    if (businessType === 'Service') {
        return 'Digital services or agency model';
    } else {
        if (budget === 'Low' && experience === 'Beginner') {
            return 'Dropshipping or Affiliate Marketing';
        } else if (budget === 'Medium') {
            return 'Print-on-demand or niche store';
        } else if (budget === 'High' && experience === 'Expert') {
            return 'Own brand / full e-commerce business';
        } else {
            // Default fallback
            return 'Dropshipping or Affiliate Marketing';
        }
    }
}

// Advisor form handling
document.addEventListener('DOMContentLoaded', function() {
    const advisorForm = document.getElementById('advisor-form');
    const resultDiv = document.getElementById('result');
    const resetBtn = document.getElementById('reset-btn');

    // Load saved data
    loadSavedData();

    if (advisorForm) {
        advisorForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const budget = document.getElementById('budget').value;
            const businessType = document.getElementById('business-type').value;
            const risk = document.getElementById('risk').value;
            const experience = document.getElementById('experience').value;

            // Validation
            if (!budget || !businessType || !risk || !experience) {
                alert('Please fill in all fields.');
                return;
            }

            // Save to localStorage
            const data = { budget, businessType, risk, experience };
            localStorage.setItem('advisorData', JSON.stringify(data));

            // Get recommendation
            const recommendation = getRecommendation(budget, businessType, risk, experience);
            const modelData = models[recommendation];

            // Display result
            document.getElementById('model-title').textContent = recommendation;
            document.getElementById('explanation').textContent = modelData.explanation;

            const prosList = document.getElementById('pros-list');
            prosList.innerHTML = '';
            modelData.pros.forEach(pro => {
                const li = document.createElement('li');
                li.textContent = pro;
                prosList.appendChild(li);
            });

            const consList = document.getElementById('cons-list');
            consList.innerHTML = '';
            modelData.cons.forEach(con => {
                const li = document.createElement('li');
                li.textContent = con;
                consList.appendChild(li);
            });

            resultDiv.classList.remove('hidden');
            resultDiv.scrollIntoView({ behavior: 'smooth' });
        });

        resetBtn.addEventListener('click', function() {
            advisorForm.reset();
            resultDiv.classList.add('hidden');
            localStorage.removeItem('advisorData');
        });
    }

    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
});

// Load saved data
function loadSavedData() {
    const savedData = localStorage.getItem('advisorData');
    if (savedData) {
        const data = JSON.parse(savedData);
        document.getElementById('budget').value = data.budget;
        document.getElementById('business-type').value = data.businessType;
        document.getElementById('risk').value = data.risk;
        document.getElementById('experience').value = data.experience;
    }
}