        document.addEventListener('DOMContentLoaded', () => {
            let countdownValue = 5;
            const countdownEl = document.getElementById('countdown');
            const flames = document.querySelectorAll('.flame');
            const cakeContainer = document.getElementById('cake-container');
            const greeting = document.getElementById('greeting');
            const redScreen = document.getElementById('red-screen');
            const nextBtn = document.getElementById('next-btn');

            let transitionTriggered = false;

            // Trigger Red Screen Event
            function triggerRedScreen() {
                if (transitionTriggered) return;
                transitionTriggered = true;
                redScreen.classList.add('active');
            }

            nextBtn.addEventListener('click', triggerRedScreen);

            // Messages Data
            const messages = {
                1: {
                    text: "Today is your birthday, and I just wanted to say happy birthday. I wish you a beautiful year full of happiness, success, and wonderful moments.",
                    img: "image1.jpg"
                },
                2: {
                    text: "Even though our paths are different now, I still wish you all the best. Happy birthday, and I hope your life is full of joy and your dreams come true.",
                    img: "image2.jpg"
                },
                3: {
                    text: "Today is a special day because it is your birthday. I wish you happiness, good health, and success in everything you do. Happy Birthday.",
                    img: "image3.jpg"
                }
            };

            const cards = document.querySelectorAll('.card');
            const messagePage = document.getElementById('message-page');
            const msgText = document.getElementById('msg-text');
            const msgImg = document.getElementById('msg-img');
            const backBtn = document.getElementById('back-btn');

            cards.forEach(card => {
                card.addEventListener('click', () => {
                    const id = card.getAttribute('data-id');
                    const data = messages[id];
                    msgText.textContent = data.text;
                    msgImg.style.backgroundImage = `url('${data.img}')`;
                    messagePage.classList.add('open');
                });
            });

            backBtn.addEventListener('click', () => {
                messagePage.classList.remove('open');
            });

            // Timer Logic
            const timerInterval = setInterval(() => {
                countdownValue--;

                if (countdownValue > 0) {
                    countdownEl.textContent = countdownValue;
                } else {
                    countdownEl.textContent = "0";
                    clearInterval(timerInterval);

                    // Step 1: Blow out candles
                    flames.forEach(flame => {
                        flame.style.opacity = '0';
                        flame.style.transform = 'translateX(-50%) scale(0)';
                        flame.style.animation = 'none'; // Stop flickering
                    });

                    // Step 2: Hide countdown and fade out cake
                    setTimeout(() => {
                        countdownEl.style.opacity = '0';
                        cakeContainer.style.opacity = '0';
                        cakeContainer.style.transform = 'scale(0.8)';

                        // Step 3: Show greeting text and flowers
                        setTimeout(() => {
                            // Cleanup display for hidden elements
                            cakeContainer.style.display = 'none';
                            countdownEl.style.display = 'none';

                            // Show the beautiful greeting
                            greeting.classList.add('show');

                            // Step 4: Automatically transition to full red screen after some time
                            setTimeout(() => {
                                triggerRedScreen();
                            }, 5000);

                        }, 2000); // 2 second for cake fade

                    }, 1500); // 1.5 seconds wait after candles blow out
                }
            }, 1000);
        });
