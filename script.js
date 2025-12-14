const amountInput = document.getElementById('amount');
        const fromCurrencySelect = document.getElementById('fromCurrency');
        const toCurrencySelect = document.getElementById('toCurrency');
        const resultInput = document.getElementById('result');
        const swapBtn = document.getElementById('swapBtn');
        const rateValue = document.getElementById('rateValue');
        const loadingMsg = document.getElementById('loadingMsg');
        const errorMsg = document.getElementById('errorMsg');
        const rateInfo = document.getElementById('rateInfo');

        let exchangeRate = null;
        const API_URL = 'https://api.exchangerate-api.com/v4/latest/';

        async function fetchExchangeRate() {
            const fromCurrency = fromCurrencySelect.value;
            const toCurrency = toCurrencySelect.value;
            
            showLoading();
            
            try {
                const response = await fetch(API_URL + fromCurrency);
                
                if (!response.ok) {
                    throw new Error('Failed to fetch');
                }
                
                const data = await response.json();
                
                if (data.rates && data.rates[toCurrency]) {
                    exchangeRate = data.rates[toCurrency];
                    updateRate();
                    convertCurrency();
                    hideMessages();
                } else {
                    throw new Error('Rate not available');
                }
            } catch (error) {
                showError();
                exchangeRate = null;
            }
        }

        function convertCurrency() {
            const amount = parseFloat(amountInput.value);
            
            if (!amount || !exchangeRate) {
                resultInput.value = '0.00';
                return;
            }
            
            const result = (amount * exchangeRate).toFixed(2);
            resultInput.value = result;
        }

        function updateRate() {
            if (exchangeRate) {
                const fromCurrency = fromCurrencySelect.value;
                const toCurrency = toCurrencySelect.value;
                rateValue.textContent = '1 ' + fromCurrency + ' = ' + exchangeRate.toFixed(4) + ' ' + toCurrency;
            }
        }

        function showLoading() {
            loadingMsg.style.display = 'block';
            errorMsg.style.display = 'none';
            rateInfo.style.display = 'none';
        }

        function showError() {
            loadingMsg.style.display = 'none';
            errorMsg.style.display = 'block';
            rateInfo.style.display = 'none';
            resultInput.value = '0.00';
        }

        function hideMessages() {
            loadingMsg.style.display = 'none';
            errorMsg.style.display = 'none';
            rateInfo.style.display = 'block';
        }

        function swapCurrencies() {
            const temp = fromCurrencySelect.value;
            fromCurrencySelect.value = toCurrencySelect.value;
            toCurrencySelect.value = temp;
            fetchExchangeRate();
        }

        amountInput.addEventListener('input', convertCurrency);
        fromCurrencySelect.addEventListener('change', fetchExchangeRate);
        toCurrencySelect.addEventListener('change', fetchExchangeRate);
        swapBtn.addEventListener('click', swapCurrencies);

        fetchExchangeRate();