// Emoji mapping and cipher logic
const supportedCharactersList = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,!?'.split('');

const emojiAlphabet = [
  '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯',
  '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆',
  '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋',
  '🐌', '🐞', '🐜', '🦟', '🦗', '🕷', '🦂', '🐢', '🐍', '🦎',
  '🦖', '🦕', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡', '🐠', '🐟',
  '🐬', '🐳', '🐋', '🦈', '🐊', '🐅', '🐆', '🦓', '🦍', '🦧',
  '🐘', '🦛', '🦏', '🐪', '🐫', '🦒', '🦘', '🐃',
  '❤️', '💖', '⭐️', '✨', '🌟', '🎁', '💝'
];

const emojiMap = new Map();
supportedCharactersList.forEach((char, index) => {
  if(index < emojiAlphabet.length) {
    emojiMap.set(char, emojiAlphabet[index]);
  }
});

console.log('Supported characters count:', supportedCharactersList.length);
console.log('Emoji alphabet count:', emojiAlphabet.length);
console.log('Emoji map size:', emojiMap.size);
console.log('First few mappings:', Array.from(emojiMap.entries()).slice(0, 10));

const reverseEmojiMap = new Map();
emojiMap.forEach((emoji, char) => {
  reverseEmojiMap.set(emoji, char);
});

function encodeMessage(text) {
  let encoded = '';
  const unsupported = [];
  
  console.log('Encoding text:', text);
  console.log('Emoji map size:', emojiMap.size);
  console.log('First few emoji map entries:', Array.from(emojiMap.entries()).slice(0, 5));
  
  for (const char of text) {
    if (emojiMap.has(char)) {
      encoded += emojiMap.get(char);
    } else {
      if (!unsupported.includes(char)) {
        unsupported.push(char);
        console.log('Unsupported character:', char, 'charCode:', char.charCodeAt(0));
      }
    }
  }

  console.log('Result:', { encoded, unsupported });
  return { encoded, unsupported };
}

function decodeMessage(emojiText) {
  let decoded = '';
  const invalid = [];
  
  // Emojis can be composed of multiple characters, so we need to handle them correctly.
  const emojis = Array.from(emojiText);
  
  for (const emoji of emojis) {
    if (reverseEmojiMap.has(emoji)) {
      decoded += reverseEmojiMap.get(emoji);
    } else {
      if (!invalid.includes(emoji)) {
        invalid.push(emoji);
      }
    }
  }

  return { decoded, invalid };
}

// Footer messages
const footerMessages = [
  "Made with ❤️ for secret fun.",
  "Sent with 🔐 & ❤️",
  "Messages wrapped in 😊 and 🔒",
  "Whispers in 🌈 & ❤️",
  "Keep it secret 🤫, keep it fun 🎉",
  "Sealed with 🔑 and 💌",
  "Made with ✨ + ❤️ for you",
  "Happiness in emojis 😍➡️🔐",
  "Your secrets live in 🧩 & ❤️",
];

// Toast notification system
function showToast(title, description) {
  const toast = document.getElementById('toast');
  const toastTitle = toast.querySelector('.toast-title');
  const toastDescription = toast.querySelector('.toast-description');
  
  toastTitle.textContent = title;
  toastDescription.textContent = description;
  
  toast.classList.remove('hidden');
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 300);
  }, 3000);
}

// Copy to clipboard functionality
function copyToClipboard(type) {
  let text = '';
  let element = null;
  
  if (type === 'encoded') {
    element = document.getElementById('encoded-text-display');
    text = element.textContent.trim();
  } else if (type === 'decoded') {
    element = document.getElementById('decoded-text-display');
    text = element.textContent.trim();
  }
  
  if (!text) {
    showToast("Nothing to copy!", "Please encode or decode a message first.");
    return;
  }
  
  // Try modern clipboard API first
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("✅ Copied to clipboard!", `${type === 'encoded' ? 'Encoded' : 'Decoded'} message has been copied.`);
    }).catch((err) => {
      console.error('Clipboard API failed:', err);
      // Fallback to old method
      fallbackCopyTextToClipboard(text, type);
    });
  } else {
    // Fallback for older browsers or non-secure contexts
    fallbackCopyTextToClipboard(text, type);
  }
}

// Fallback copy method for older browsers
function fallbackCopyTextToClipboard(text, type) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  textArea.style.top = '-999999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  
  try {
    const successful = document.execCommand('copy');
    if (successful) {
      showToast("✅ Copied to clipboard!", `${type === 'encoded' ? 'Encoded' : 'Decoded'} message has been copied.`);
    } else {
      showToast("❌ Copy failed!", "Please copy manually: " + text.substring(0, 50) + "...");
    }
  } catch (err) {
    console.error('Fallback copy failed:', err);
    showToast("❌ Copy failed!", "Please copy manually: " + text.substring(0, 50) + "...");
  }
  
  document.body.removeChild(textArea);
}

// Tab functionality
function initTabs() {
  const tabTriggers = document.querySelectorAll('.tab-trigger');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const targetTab = trigger.getAttribute('data-tab');
      
      // Remove active class from all triggers and contents
      tabTriggers.forEach(t => t.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      // Add active class to clicked trigger and corresponding content
      trigger.classList.add('active');
      document.getElementById(`${targetTab}-tab`).classList.add('active');
    });
  });
}

// Theme toggle functionality
function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  let theme = localStorage.getItem('theme') || 'light';
  
  // Set initial theme
  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    theme = 'dark';
  }
  
  themeToggle.addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  });
}

// Floating emojis functionality
function initFloatingEmojis() {
  const floatingEmojisContainer = document.getElementById('floating-emojis');
  const EMOJI_COUNT = 30;
  
  for (let i = 0; i < EMOJI_COUNT; i++) {
    const emoji = emojiAlphabet[Math.floor(Math.random() * emojiAlphabet.length)];
    const emojiElement = document.createElement('span');
    emojiElement.className = 'floating-emoji';
    emojiElement.textContent = emoji;
    
    // Random positioning and animation
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const fontSize = Math.random() * 1.5 + 1;
    const duration = Math.random() * 10 + 10;
    const delay = Math.random() * -10;
    const opacity = Math.random() * 0.6 + 0.1;
    
    emojiElement.style.cssText = `
      left: ${left}%;
      top: ${top}%;
      font-size: ${fontSize}rem;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      opacity: ${opacity};
      transform: translate(-50%, -50%);
    `;
    
    floatingEmojisContainer.appendChild(emojiElement);
  }
}

// Encode functionality
function initEncode() {
  const encodeBtn = document.getElementById('encode-btn');
  const clearEncodeBtn = document.getElementById('clear-encode-btn');
  const encodeInput = document.getElementById('encode-input');
  const encodedResult = document.getElementById('encoded-result');
  const encodedTextDisplay = document.getElementById('encoded-text-display');
  const unsupportedCharsAlert = document.getElementById('unsupported-chars-alert');
  const unsupportedCharsText = document.getElementById('unsupported-chars-text');
  
  encodeBtn.addEventListener('click', () => {
    const inputText = encodeInput.value.trim();
    if (!inputText) return;
    
    const { encoded, unsupported } = encodeMessage(inputText);
    
    // Display encoded text
    encodedTextDisplay.textContent = encoded;
    encodedResult.classList.remove('hidden');
    
    // Show unsupported characters warning if any
    if (unsupported.length > 0) {
      console.log('Unsupported characters found:', unsupported);
      unsupportedCharsText.textContent = `The following characters are not supported and were ignored: ${unsupported.join(", ")}`;
      unsupportedCharsAlert.classList.remove('hidden');
    } else {
      console.log('No unsupported characters');
      unsupportedCharsAlert.classList.add('hidden');
    }
  });
  
  clearEncodeBtn.addEventListener('click', () => {
    encodeInput.value = '';
    encodedResult.classList.add('hidden');
    unsupportedCharsAlert.classList.add('hidden');
  });
}

// Decode functionality
function initDecode() {
  const decodeBtn = document.getElementById('decode-btn');
  const clearDecodeBtn = document.getElementById('clear-decode-btn');
  const decodeInput = document.getElementById('decode-input');
  const decodedResult = document.getElementById('decoded-result');
  const decodedTextDisplay = document.getElementById('decoded-text-display');
  const invalidEmojisAlert = document.getElementById('invalid-emojis-alert');
  const invalidEmojisText = document.getElementById('invalid-emojis-text');
  
  decodeBtn.addEventListener('click', () => {
    const emojiInput = decodeInput.value.trim();
    if (!emojiInput) return;
    
    const { decoded, invalid } = decodeMessage(emojiInput);
    
    // Display decoded text
    decodedTextDisplay.textContent = decoded;
    decodedResult.classList.remove('hidden');
    
    // Show invalid emojis warning if any
    if (invalid.length > 0) {
      invalidEmojisText.textContent = `The following emojis are not part of the cipher and were ignored: ${invalid.join(" ")}`;
      invalidEmojisAlert.classList.remove('hidden');
    } else {
      invalidEmojisAlert.classList.add('hidden');
    }
  });
  
  clearDecodeBtn.addEventListener('click', () => {
    decodeInput.value = '';
    decodedResult.classList.add('hidden');
    invalidEmojisAlert.classList.add('hidden');
  });
}

// Random footer message
function setRandomFooterMessage() {
  const footerMessage = document.getElementById('footer-message');
  const randomIndex = Math.floor(Math.random() * footerMessages.length);
  footerMessage.textContent = footerMessages[randomIndex];
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing...');
  
  // Ensure alerts are hidden by default
  const unsupportedCharsAlert = document.getElementById('unsupported-chars-alert');
  const invalidEmojisAlert = document.getElementById('invalid-emojis-alert');
  
  console.log('Found unsupported chars alert:', unsupportedCharsAlert);
  console.log('Found invalid emojis alert:', invalidEmojisAlert);
  
  if (unsupportedCharsAlert) {
    unsupportedCharsAlert.classList.add('hidden');
    console.log('Hidden unsupported chars alert');
  }
  if (invalidEmojisAlert) {
    invalidEmojisAlert.classList.add('hidden');
    console.log('Hidden invalid emojis alert');
  }
  
  initTabs();
  initThemeToggle();
  initFloatingEmojis();
  initEncode();
  initDecode();
  setRandomFooterMessage();
});
