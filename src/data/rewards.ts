export type RewardCategory = 'kdrama' | 'books' | 'roast' | 'science' | 'celebration';

export interface Reward {
    id: string;
    giphyId: string;
    label: string;
    category: RewardCategory;
}

// Giphy embed URL: https://media.giphy.com/media/{giphyId}/giphy.gif
export const REWARDS: Reward[] = [
    // 🎭 K-Drama
    { id: 'k1', giphyId: 'l0HlPGhPRtmqkJ80g', label: 'Yes Queen!', category: 'kdrama' },
    { id: 'k2', giphyId: '3oEjHAUOqG3lSS0f1C', label: 'Hair Flip', category: 'kdrama' },
    { id: 'k3', giphyId: 'TgL7lPMnFSrTx0guQO', label: 'Heart Eyes', category: 'kdrama' },
    { id: 'k4', giphyId: 'xT9IgG50Lg7rusNZ6E', label: 'K-drama Cry', category: 'kdrama' },
    { id: 'k5', giphyId: '3o7abKhOpu0NwenH3O', label: 'Winning!', category: 'kdrama' },
    { id: 'k6', giphyId: 'l0MYGb1LuZ3n7dRnO', label: 'Shocked!', category: 'kdrama' },
    { id: 'k7', giphyId: 'fApUDzMfaMUpUNNRHd', label: 'Main Character', category: 'kdrama' },
    { id: 'k8', giphyId: '26BRBKqUiq586bRVm', label: 'Clapping', category: 'kdrama' },
    { id: 'k9', giphyId: 'ZdUnQS4AXEl96', label: 'You did it!', category: 'kdrama' },
    { id: 'k10', giphyId: 'l4pTjOu0NsrLApt0c', label: 'Proud of you', category: 'kdrama' },
    { id: 'k11', giphyId: 'xT9IgDECMoD3bMTT2g', label: 'Glow Up', category: 'kdrama' },
    { id: 'k12', giphyId: '3NtY188QaxDdC', label: 'Daebak!', category: 'kdrama' },
    { id: 'k13', giphyId: 'jndc0TK1FBkFi', label: 'So Cute', category: 'kdrama' },
    { id: 'k14', giphyId: 'cM0tKHFBm1VoOUSDCr', label: 'Fighting!', category: 'kdrama' },
    { id: 'k15', giphyId: 'l0HlNaQ6gWfllcjDO', label: 'Wink', category: 'kdrama' },
    { id: 'k16', giphyId: 'xT9IgBshbPMmNi3EJa', label: 'Power Move', category: 'kdrama' },
    { id: 'k17', giphyId: 'l46CyJmS9KUbokzsI', label: 'Chef Kiss', category: 'kdrama' },
    { id: 'k18', giphyId: 'l0HlHc31k7kFAJyXm', label: 'Running', category: 'kdrama' },
    { id: 'k19', giphyId: 'PiFpFTuMFoKN4vFLuF', label: 'Thumbs Up', category: 'kdrama' },
    { id: 'k20', giphyId: 'l0HlvtIPzPdt2usKs', label: 'So Smart', category: 'kdrama' },

    // 📚 Books & Study
    { id: 'b1', giphyId: 'WoWm8YzFkJiOneGaWT', label: 'Reading is Life', category: 'books' },
    { id: 'b2', giphyId: 'NFA61GS9qKZ68', label: 'Nerdin\' Out', category: 'books' },
    { id: 'b3', giphyId: '13rQ7rrTrvZXlm', label: 'Study Mode On', category: 'books' },
    { id: 'b4', giphyId: 'MEHv2QkJwAX8k', label: 'Big Brain', category: 'books' },
    { id: 'b5', giphyId: 'l0HlJ0oGCvVUAkEzu', label: 'Aced it!', category: 'books' },
    { id: 'b6', giphyId: 'l3q2XhfQ8oCkm1Ts4', label: 'Light Bulb!', category: 'books' },
    { id: 'b7', giphyId: 'BpGWitbFZflfSUYuZ9', label: 'Genius!', category: 'books' },
    { id: 'b8', giphyId: 'H7kfFDvD9HSYGRbvid', label: 'Future Topper', category: 'books' },
    { id: 'b9', giphyId: 'hf1ajv2RWoRSw', label: 'Smarty Pants', category: 'books' },
    { id: 'b10', giphyId: 'UtEUhkfriklonVdweC', label: 'Bookworm Energy', category: 'books' },
    { id: 'b11', giphyId: '3ornjSL2sBcPflIDiU', label: 'Thinking Hard', category: 'books' },
    { id: 'b12', giphyId: 'APd9bGNKHmxwI', label: 'Correct!', category: 'books' },
    { id: 'b13', giphyId: 'ohdY5OaQmikxC', label: 'Mind Blown', category: 'books' },
    { id: 'b14', giphyId: '3o7TKSx0g7RlRLjHgk', label: 'Thinking Cap', category: 'books' },
    { id: 'b15', giphyId: 'GCvktC0KFfdqM', label: 'Full Marks Streak', category: 'books' },

    // 😂 Roast / Funny
    { id: 'r1', giphyId: 'SVgKToBLI6S2zQv4y4', label: 'Roasted!', category: 'roast' },
    { id: 'r2', giphyId: 'Vuw9m5PXdy7ulF5V57', label: 'Get Rekt', category: 'roast' },
    { id: 'r3', giphyId: 'xT9IgG50Lg7rusNZ6E', label: 'Eyeroll Energy', category: 'roast' },
    { id: 'r4', giphyId: '10bKPDIO0vFCDK', label: 'Mic Drop', category: 'roast' },
    { id: 'r5', giphyId: 'lXiRm5H49zYmHf3i5', label: 'That Easy', category: 'roast' },
    { id: 'r6', giphyId: 'l0HlvI2anTsZZZPkc', label: 'Not Even Close', category: 'roast' },
    { id: 'r7', giphyId: 'xTiTnqUxyWbsAXq7Ju', label: 'Too Easy!', category: 'roast' },
    { id: 'r8', giphyId: 'H5C8CevNMbpBqNqFjl', label: 'Slay!', category: 'roast' },
    { id: 'r9', giphyId: '3o7TKRwpns23QMNNiE', label: 'Iconic!', category: 'roast' },
    { id: 'r10', giphyId: 'xT9IgzVCNEkPJhbpvG', label: 'Nailed It!', category: 'roast' },
    { id: 'r11', giphyId: '3o7TKF1fSIs1R19B8k', label: 'Sheesh', category: 'roast' },
    { id: 'r12', giphyId: 'xT9IgFLDE78eeOT4YM', label: 'That\'s Wild', category: 'roast' },
    { id: 'r13', giphyId: '26gsjCZpPolPr3sBy', label: 'Dramatic', category: 'roast' },
    { id: 'r14', giphyId: 'LpkBAUDg5HUkJOeVs8', label: 'Caught in 4K', category: 'roast' },
    { id: 'r15', giphyId: 'ycagqBBmO2wKipnVPi', label: 'Periodt!', category: 'roast' },
    { id: 'r16', giphyId: 'FoH28YcAs4dYkQPEDK', label: 'No Thoughts', category: 'roast' },
    { id: 'r17', giphyId: '3ohzdIuqJoo8QdKlnW', label: 'Snapped!', category: 'roast' },
    { id: 'r18', giphyId: 'SAIBjEB2pHNjWbxRdT', label: 'Big Flex', category: 'roast' },
    { id: 'r19', giphyId: '077i6AULCXc0FKTj9s', label: 'No Cap', category: 'roast' },
    { id: 'r20', giphyId: 'l2JhpjWPccQhsAMfu', label: 'Legendary Move', category: 'roast' },

    // 🔬 Science Meme
    { id: 's1', giphyId: 'kbXOmrAmERMjC', label: 'Science Magic!', category: 'science' },
    { id: 's2', giphyId: 'DKnMqdm9i980E', label: 'Explosion!', category: 'science' },
    { id: 's3', giphyId: 'lXiRsFuUoIFrxqAuCZ', label: 'Lab Wizard', category: 'science' },
    { id: 's4', giphyId: '5b8XflRuqTLRSWY68Z', label: 'Eureka!', category: 'science' },
    { id: 's5', giphyId: 'WsKVAeGJSMwR2', label: 'Science!', category: 'science' },
    { id: 's6', giphyId: 'GDnomdCRRP0QM', label: 'Nailed Chemistry', category: 'science' },
    { id: 's7', giphyId: 'jUwpNzg9IcyrK', label: 'Physics Gang', category: 'science' },
    { id: 's8', giphyId: 'ZoAmAqMkBBMcLijhOr', label: 'Hmm Laws?', category: 'science' },
    { id: 's9', giphyId: 'YnkMcHgNIMW4Yfmjxr', label: 'Ohm My!', category: 'science' },
    { id: 's10', giphyId: 'v2ZrZFZtQgqNy', label: 'Big Brain Physics', category: 'science' },
    { id: 's11', giphyId: 'l0HlPjs3ELLIHTvjW', label: 'Refracted!', category: 'science' },
    { id: 's12', giphyId: 'dIxkmtCuuBQuM9Ux1E', label: 'Element Master', category: 'science' },
    { id: 's13', giphyId: 'H7kfFDvD9HSYGRbvid', label: 'Periodic Win', category: 'science' },
    { id: 's14', giphyId: 'xT9IgogKdXpIo7BCSS', label: 'Carbon Queen', category: 'science' },
    { id: 's15', giphyId: 'g9582DNuQppxC', label: 'Acid Base Master', category: 'science' },

    // 🎉 Celebration
    { id: 'c1', giphyId: 'g9582DNuQppxC', label: 'Confetti!', category: 'celebration' },
    { id: 'c2', giphyId: 'artJ8RGNbMNZC', label: 'Fireworks!', category: 'celebration' },
    { id: 'c3', giphyId: 'Is1O1TWV0LEJi', label: 'Dance Party', category: 'celebration' },
    { id: 'c4', giphyId: 'l0MYt5jPR6QX5pnqM', label: 'Level Up!', category: 'celebration' },
    { id: 'c5', giphyId: 'a0h7sAqON67nO', label: 'Champion!', category: 'celebration' },
    { id: 'c6', giphyId: 'l3q2K5jinAlChoCLS', label: 'Star Earned!', category: 'celebration' },
    { id: 'c7', giphyId: 'LHZyixOnAts08', label: 'Trophy!', category: 'celebration' },
    { id: 'c8', giphyId: 'nV9cqCQMSmcOA', label: 'Gold Star!', category: 'celebration' },
    { id: 'c9', giphyId: '5GoVLqeAOo6PK', label: 'Woohoo!', category: 'celebration' },
    { id: 'c10', giphyId: '26tPplGWjN0xLybiU', label: 'You Rock!', category: 'celebration' },
    { id: 'c11', giphyId: '111ebonCs90754', label: 'Clapping!', category: 'celebration' },
    { id: 'c12', giphyId: 'LN4c49kHMnOqc', label: 'Yassss!', category: 'celebration' },
];

export function getGifUrl(giphyId: string): string {
    return `https://media.giphy.com/media/${giphyId}/giphy.gif`;
}

export const CATEGORY_LABELS: Record<RewardCategory, string> = {
    kdrama: '🎭 K-Drama',
    books: '📚 Books & Study',
    roast: '😂 Roast / Funny',
    science: '🔬 Science Meme',
    celebration: '🎉 Celebration',
};
