 // Form validation and submission
        const form = document.getElementById('paymentForm');
        const loading = document.getElementById('loading');
        const amountInput = document.getElementById('amount');
        const amountDisplay = document.getElementById('amountDisplay');
        const usdtAmount = document.getElementById('usdtAmount');
        const submitBtn = document.getElementById('submitBtn');

        // Update USDT amount when USD amount changes
        amountInput.addEventListener('input', function() {
            const usdAmount = parseFloat(this.value) || 0;
            amountDisplay.textContent = `$${usdAmount.toFixed(2)}`;
            usdtAmount.textContent = usdAmount.toFixed(2); // Assuming 1:1 ratio for demo
        });

        // Form validation
        function validateField(field, errorElement, validationFn) {
            const value = field.value.trim();
            const isValid = validationFn(value);
            
            if (!isValid) {
                field.style.borderColor = '#e74c3c';
                errorElement.style.display = 'block';
                return false;
            } else {
                field.style.borderColor = '#00b894';
                errorElement.style.display = 'none';
                return true;
            }
        }

        function validateEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        function validatePhone(phone) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            return phoneRegex.test(phone.replace(/\s/g, ''));
        }

        // Real-time validation
        const fields = [
            { input: 'fullName', error: 'fullNameError', validator: (v) => v.length >= 2 },
            { input: 'email', error: 'emailError', validator: validateEmail },
            { input: 'phone', error: 'phoneError', validator: validatePhone },
            { input: 'country', error: 'countryError', validator: (v) => v !== '' },
            { input: 'amount', error: 'amountError', validator: (v) => parseFloat(v) >= 1 }
        ];

        fields.forEach(field => {
            const input = document.getElementById(field.input);
            const error = document.getElementById(field.error);
            
            input.addEventListener('blur', () => {
                validateField(input, error, field.validator);
            });
        });

        // Form submission
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Validate all fields
            let isFormValid = true;
            fields.forEach(field => {
                const input = document.getElementById(field.input);
                const error = document.getElementById(field.error);
                if (!validateField(input, error, field.validator)) {
                    isFormValid = false;
                }
            });

            if (!isFormValid) {
                return;
            }

            // Show loading
            form.style.display = 'none';
            loading.style.display = 'block';

            // Simulate payment processing
            try {
                // In a real application, this would make an API call to Binance Pay
                await simulatePaymentProcessing();
                
                // Generate mock transaction ID
                const transactionId = 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
                const amount = document.getElementById('amount').value;
                
                // Update success page with transaction details
                document.getElementById('finalTransactionId').textContent = transactionId;
                document.getElementById('finalAmount').textContent = `${parseFloat(amount).toFixed(2)}`;
                document.getElementById('transactionDate').textContent = new Date().toLocaleString();
                
                // Hide loading and show success page
                loading.style.display = 'none';
                document.getElementById('successPage').style.display = 'flex';
                
                // Add confetti effect
                setTimeout(createConfetti, 500);
                
            } catch (error) {
                loading.style.display = 'none';
                form.style.display = 'block';
                alert('Payment failed. Please try again.');
            }
        });

        function simulatePaymentProcessing() {
            return new Promise((resolve) => {
                // Simulate API call delay
                setTimeout(resolve, 3000);
            });
        }

        // Success page functions
        function downloadReceipt() {
            // Create a simple receipt text
            const transactionId = document.getElementById('finalTransactionId').textContent;
            const amount = document.getElementById('finalAmount').textContent;
            const date = document.getElementById('transactionDate').textContent;
            
            const receipt = `
BINANCE PAY RECEIPT
==================
Transaction ID: ${transactionId}
Amount: ${amount}
Payment Method: USDT TRC20
Status: Completed
Date: ${date}
==================
Thank you for using Binance Pay!
            `;
            
            const blob = new Blob([receipt], { type: 'text/plain' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `receipt_${transactionId}.txt`;
            a.click();
            window.URL.revokeObjectURL(url);
        }

        function goHome() {
            // Reset the form and go back to the payment page
            document.getElementById('successPage').style.display = 'none';
            form.style.display = 'block';
            form.reset();
            
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.textContent = 'Complete Payment';
            
            // Reset amount display
            amountDisplay.textContent = '$100.00';
            usdtAmount.textContent = '100.00';
            amountInput.value = '100.00';
            
            // Reset field styles
            document.querySelectorAll('input, select').forEach(input => {
                input.style.borderColor = '#e1e5e9';
            });
            
            // Clear all error messages
            document.querySelectorAll('.error').forEach(error => {
                error.style.display = 'none';
            });
        }

        // Confetti effect
        function createConfetti() {
            const colors = ['#1e90ff', '#00bfff', '#f0b90b', '#10b981', '#8b5cf6'];
            const confettiCount = 50;
            
            for (let i = 0; i < confettiCount; i++) {
                setTimeout(() => {
                    const confetti = document.createElement('div');
                    confetti.style.cssText = `
                        position: fixed;
                        width: 10px;
                        height: 10px;
                        background: ${colors[Math.floor(Math.random() * colors.length)]};
                        border-radius: 50%;
                        pointer-events: none;
                        z-index: 1001;
                        left: ${Math.random() * 100}%;
                        top: -10px;
                        animation: confettiFall 3s linear forwards;
                    `;
                    
                    document.body.appendChild(confetti);
                    
                    setTimeout(() => confetti.remove(), 3000);
                }, i * 50);
            }
        }

        // Add confetti animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes confettiFall {
                to {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Add some interactive animations
        document.querySelectorAll('input, select').forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'translateY(-2px)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = 'translateY(0)';
            });
        });

        // Copy wallet address functionality
        document.querySelector('.wallet-address').addEventListener('click', function() {
            const address = 'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE';
            navigator.clipboard.writeText(address).then(() => {
                const original = this.innerHTML;
                this.innerHTML = '<strong>Address copied to clipboard!</strong>';
                setTimeout(() => {
                    this.innerHTML = original;
                }, 2000);
            });
        });