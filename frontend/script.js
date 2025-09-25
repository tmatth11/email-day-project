const baseUrl = 'http://localhost:3000/';
const offerForm = document.getElementById('offer-form');

// Send email using form data
offerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Collect form data
    const formData = new FormData(event.target);

    // Format position salary to USD
    const usd = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    });

    const formattedSalary = usd.format(formData.get('candidate-salary'));

    const data = {
        candidateName: formData.get('candidate-name'),
        candidatePosition: formData.get('candidate-position'),
        candidateEmail: formData.get('candidate-email'),
        candidateSalary: formattedSalary,
        companyName: formData.get('company-name'),
        companyAddress: formData.get('company-address'),
        companyEmail: formData.get('company-email'),
        companyPhone: formData.get('company-phone')
    };

    // Make POST request to /email
    try {
        const response = await fetch(`${baseUrl}email`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            await response.json();
            alert("Email sent successfully!");
        }
        else {
            alert("Failed to send email.");
        }
    }
    catch (error) {
        console.error("Error: ", error)
    }
});