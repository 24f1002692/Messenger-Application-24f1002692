export const thoughts = [
    "Share a thought", "What's on your mind?", "Current mood?", "Any good news?", "Song on repeat?", "Weekend plans?", "Say something nice",
];

// picked once per page load, so it changes on refresh
export const randomThought = thoughts[Math.floor(Math.random() * thoughts.length)];