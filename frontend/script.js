const form = document.getElementById('carForm');
        const resultDiv = document.getElementById('result');

        form.onsubmit = async (e) => {
            e.preventDefault();
            
            const make = document.getElementById('make').value;
            const model = document.getElementById('model').value;
            const year = parseInt(document.getElementById('year').value);
            
            const ownersRaw = document.getElementById('owners').value;
            const owners = ownersRaw ? ownersRaw.split(',').map(s => s.trim()).filter(s => s !== "") : [];

            const carData = { make, model, year, owners };

            try {
                const response = await fetch('/cars', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(carData)
                });

                const data = await response.json();

                if (response.ok) {
                    resultDiv.className = 'success';
                    resultDiv.innerHTML = ` ${data.message}<br>Добавлен: ${data.data.make} ${data.data.model}`;
                    form.reset();
                } else {
                    resultDiv.className = 'error';
                    resultDiv.innerText = `Ошибка: ${data.message}`;
                }
            } catch (err) {
                resultDiv.className = 'error';
                resultDiv.innerText = 'Не удалось связаться с сервером';
            }
            
            resultDiv.style.display = 'block';
        };