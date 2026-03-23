/**
 * Public API Playground - Application Logic
 * Integrates 4 distinct APIs and handles UI State
 */

// --- UTILS ---
const hide = (el) => el.classList.add('hidden');
const show = (el) => el.classList.remove('hidden');

// ==========================================
// 1. DOG FINDER API
// ==========================================
const btnGetDog = document.getElementById('btn-get-dog');
const btnCopyDog = document.getElementById('btn-copy-dog');
const dogState = document.getElementById('dog-state');
const dogLoader = document.getElementById('dog-loader');
const dogImageContainer = document.getElementById('dog-image-container');
const dogImage = document.getElementById('dog-image');
const dogInfo = document.getElementById('dog-info');
const dogBreed = document.getElementById('dog-breed');

let currentDogUrl = '';

btnGetDog.addEventListener('click', async () => {
    try {
        // UI Loading Route
        hide(dogState);
        hide(dogImageContainer);
        hide(dogInfo);
        hide(btnCopyDog);
        show(dogLoader);

        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        if (!response.ok) throw new Error('Failed to fetch dog image');
        
        const data = await response.json();
        if (data.status === 'success') {
            currentDogUrl = data.message;
            dogImage.src = currentDogUrl;
            
            // Extract the breed from the URL (format: https://.../breeds/hound-afghan/...)
            const breedString = currentDogUrl.split('breeds/')[1]?.split('/')[0] || 'Unknown';
            const formattedBreed = breedString.split('-').reverse().join(' ');
            
            dogBreed.textContent = formattedBreed;

            // Show once image is fully loaded via browser
            dogImage.onload = () => {
                hide(dogLoader);
                show(dogImageContainer);
                show(dogInfo);
                show(btnCopyDog);
            };
        }
    } catch (error) {
        hide(dogLoader);
        show(dogState);
        dogState.textContent = 'Oops! Failed to fetch dog. Try again.';
        dogState.classList.add('error-text');
        console.error('Dog API Error:', error);
    }
});

btnCopyDog.addEventListener('click', async () => {
    if (!currentDogUrl) return;
    try {
        await navigator.clipboard.writeText(currentDogUrl);
        const originalText = btnCopyDog.textContent;
        btnCopyDog.textContent = 'Copied!';
        setTimeout(() => {
            btnCopyDog.textContent = originalText;
        }, 2000);
    } catch (err) {
        console.error('Failed to copy text: ', err);
    }
});


// ==========================================
// 2. JOKE GENERATOR API
// ==========================================
const btnGetJoke = document.getElementById('btn-get-joke');
const btnNextJoke = document.getElementById('btn-next-joke');
const jokeState = document.getElementById('joke-state');
const jokeLoader = document.getElementById('joke-loader');
const jokeContent = document.getElementById('joke-content');
const jokeSetup = document.getElementById('joke-setup');
const jokePunchline = document.getElementById('joke-punchline');

const fetchJoke = async () => {
    try {
        hide(jokeState);
        hide(jokeContent);
        hide(btnNextJoke);
        show(jokeLoader);

        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        if (!response.ok) throw new Error('Failed to fetch joke');
        const data = await response.json();

        jokeSetup.textContent = data.setup;
        jokePunchline.textContent = data.punchline;

        hide(jokeLoader);
        show(jokeContent);
        show(btnNextJoke);

        // Hide "Get Joke" button since "Next Joke" has taken over
        hide(btnGetJoke);

    } catch (error) {
        hide(jokeLoader);
        show(jokeState);
        jokeState.textContent = 'Oops! Failed to fetch joke. Try again.';
        jokeState.classList.add('error-text');
        console.error('Joke API Error:', error);
    }
};

btnGetJoke.addEventListener('click', fetchJoke);
btnNextJoke.addEventListener('click', fetchJoke);


// ==========================================
// 3. RANDOM USER PROFILE API
// ==========================================
const btnGetUser = document.getElementById('btn-get-user');
const userState = document.getElementById('user-state');
const userLoader = document.getElementById('user-loader');
const userProfile = document.getElementById('user-profile');

const userAvatar = document.getElementById('user-avatar');
const userName = document.getElementById('user-name');
const userEmail = document.getElementById('user-email');
const userCountry = document.getElementById('user-country');
const userAge = document.getElementById('user-age');

btnGetUser.addEventListener('click', async () => {
    try {
        hide(userState);
        hide(userProfile);
        show(userLoader);

        const response = await fetch('https://randomuser.me/api/');
        if (!response.ok) throw new Error('Failed to fetch user');
        const data = await response.json();
        
        const user = data.results[0];

        userAvatar.src = user.picture.large;
        userName.textContent = `${user.name.first} ${user.name.last}`;
        userEmail.textContent = user.email;
        userCountry.textContent = user.location.country;
        userAge.textContent = `${user.dob.age} years old`;

        // Wait for profile picture to load before showing the profile box
        userAvatar.onload = () => {
            hide(userLoader);
            show(userProfile);
            btnGetUser.textContent = 'Get Another User';
        };

    } catch (error) {
        hide(userLoader);
        show(userState);
        userState.textContent = 'Oops! Failed to fetch user. Try again.';
        userState.classList.add('error-text');
        console.error('User API Error:', error);
    }
});


// ==========================================
// 4. JSON PLACEHOLDER (POSTS) API
// ==========================================
const btnGetPost = document.getElementById('btn-get-post');
const postState = document.getElementById('post-state');
const postLoader = document.getElementById('post-loader');
const postContent = document.getElementById('post-content');
const postTitle = document.getElementById('post-title');
const postBody = document.getElementById('post-body');

btnGetPost.addEventListener('click', async () => {
    try {
        hide(postState);
        hide(postContent);
        show(postLoader);

        // Fetch a random post by picking an ID between 1 and 100
        const randomId = Math.floor(Math.random() * 100) + 1;
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${randomId}`);
        if (!response.ok) throw new Error('Failed to fetch post');
        const post = await response.json();

        postTitle.textContent = post.title;
        postBody.textContent = post.body;

        hide(postLoader);
        show(postContent);
        btnGetPost.textContent = 'Get Another Post';

    } catch (error) {
        hide(postLoader);
        show(postState);
        postState.textContent = 'Oops! Failed to fetch post. Try again.';
        postState.classList.add('error-text');
        console.error('Post API Error:', error);
    }
});
