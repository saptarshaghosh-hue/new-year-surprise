
/* ---------------------------------
   PAGE NAVIGATION
--------------------------------- */

function showPage(pageId) {

    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    document.getElementById(pageId).classList.add('active');

}


/* ---------------------------------
   STARS
--------------------------------- */

function createStars(id, amount) {

    const container = document.getElementById(id);

    for (let i = 0; i < amount; i++) {

        const star = document.createElement('div');

        star.className = 'star';

        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';

        star.style.animationDelay = Math.random() * 3 + 's';

        container.appendChild(star);

    }

}

createStars('stars1', 100);
createStars('stars2', 120);
createStars('stars3', 120);
createStars('starsFinal', 120);


/* ---------------------------------
   FLOATING LANTERNS
--------------------------------- */

function createLanterns(id, amount) {

    const container = document.getElementById(id);

    for (let i = 0; i < amount; i++) {

        const lantern = document.createElement('div');

        lantern.className = 'small-lantern';

        lantern.style.left = Math.random() * 100 + '%';

        lantern.style.animationDuration =
            (15 + Math.random() * 20) + 's';

        lantern.style.animationDelay =
            (-Math.random() * 30) + 's';

        lantern.style.transform =
            `scale(${0.5 + Math.random()})`;

        container.appendChild(lantern);

    }

}

createLanterns('lanternContainer', 35);
createLanterns('lanternContainer3', 25);


/* ---------------------------------
   PAGE 1: OPEN GREETING
--------------------------------- */

const openCard = document.getElementById('openCard');

openCard.addEventListener('click', () => {

    const card = document.getElementById('greetingCard');

    card.style.transition = '1s';
    card.style.transform = 'scale(1.6) rotate(10deg)';
    card.style.opacity = '0';

    openCard.style.opacity = '0';

    setTimeout(() => {
        showPage('page2');
    }, 1000);

});


/* ---------------------------------
   PARTICLE EXPLOSION
--------------------------------- */

function createBurst(x, y, colors, count = 70) {

    const burst = document.createElement('div');

    burst.className = 'burst';

    burst.style.left = x + 'px';
    burst.style.top = y + 'px';

    document.body.appendChild(burst);

    for (let i = 0; i < count; i++) {

        const particle = document.createElement('div');

        particle.className = 'particle';

        const angle = Math.random() * Math.PI * 2;
        const distance = 60 + Math.random() * 160;

        particle.style.setProperty(
            '--x',
            Math.cos(angle) * distance + 'px'
        );

        particle.style.setProperty(
            '--y',
            Math.sin(angle) * distance + 'px'
        );

        const color =
            colors[Math.floor(Math.random() * colors.length)];

        particle.style.background = color;
        particle.style.color = color;

        burst.appendChild(particle);

    }

    setTimeout(() => {
        burst.remove();
    }, 1600);

}


/* ---------------------------------
   PAGE 2: LANTERN EXPLOSION
--------------------------------- */

let lanternUsed = false;

document.getElementById('lanternButton')
    .addEventListener('click', () => {

        if (lanternUsed) return;

        lanternUsed = true;

        const lantern = document.getElementById('mainLantern');

        const rect = lantern.getBoundingClientRect();

        createBurst(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            ['#ffb75f', '#ffe6a8', '#ffffff', '#8cc8ff'],
            120
        );

        lantern.style.transition = '1s';
        lantern.style.transform = 'scale(2) rotate(180deg)';
        lantern.style.opacity = '0';

        setTimeout(() => {
            showPage('page3');
        }, 1300);

    });


/* ---------------------------------
   FIREWORK MESSAGES
--------------------------------- */

const messages = [

    {
        word: 'HAPPY',

        title: 'A piece of our world ♡',

        text: "It's not a new year my sontai it will a piece of puzzle that will have collected by us to make whole precius world of us in the future."
    },

    {
        word: 'NEW',

        title: 'A special promise ♡',

        text: "I will give a kisssiiii for a long minute that will make a new year very special for meeeeeee."
    },

    {
        word: 'YEAR',

        title: 'Before this year ends ♡',

        text: `Before this year ends,

I want to tell you something.

Thank you for coming into my life. Thank you for giving me smiles. Thank you for supporting me always.

You are very special to me. I love you a lot.
You mean so much to my heart
And I love you forever my jaanuuuu.`
    }

];

const collected = [false, false, false];


/* ---------------------------------
   WORD COLLECTION
--------------------------------- */

function updateWords() {

    const display = document.getElementById('wordDisplay');

    display.innerHTML = '';

    messages.forEach((message, index) => {

        if (collected[index]) {

            const word = document.createElement('span');

            word.className = 'word';
            word.textContent = message.word;

            display.appendChild(word);

        }

    });

}


/* ---------------------------------
   FIREWORK CLICK
--------------------------------- */

const rockets = document.querySelectorAll('.rocket');

rockets.forEach((rocket, index) => {

    rocket.addEventListener('click', () => {

        const rect = rocket.getBoundingClientRect();

        const colors = [
            ['#51baff', '#ffffff', '#ffd88c'],
            ['#ff7777', '#ffda9a', '#ffffff'],
            ['#c78aff', '#ffb9e6', '#ffffff']
        ];

        createBurst(
            rect.left + rect.width / 2,
            rect.top,
            colors[index],
            100
        );

        collected[index] = true;

        updateWords();

        document.getElementById('messageTitle').textContent =
            messages[index].title;

        document.getElementById('messageText').textContent =
            messages[index].text;

        document.getElementById('messageOverlay')
            .classList.add('show');

    });

});


/* ---------------------------------
   CLOSE MESSAGE
--------------------------------- */

document.getElementById('closeMessage')
    .addEventListener('click', () => {

        document.getElementById('messageOverlay')
            .classList.remove('show');

        if (collected.every(Boolean)) {

            setTimeout(() => {

                document.getElementById('finalPage')
                    .classList.add('show');

                createBurst(
                    window.innerWidth / 2,
                    window.innerHeight / 2,
                    ['#ffce85', '#ffffff', '#79baff', '#ffb5d9'],
                    150
                );

            }, 700);

        }

    });


/* ---------------------------------
   FINAL PAGE BACK BUTTON
--------------------------------- */

document.getElementById('finalBack')
    .addEventListener('click', () => {

        document.getElementById('finalPage')
            .classList.remove('show');

    });

