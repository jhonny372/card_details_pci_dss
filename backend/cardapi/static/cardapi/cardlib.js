// PCI DSS-compliant card API JS library
(function(window) {
  const API_BASE = window.CARD_API_BASE || 'http://localhost:3001/api';
    console.log('[CardLib] Script loaded');
    window.addEventListener('message', (event) => {
      console.log('[CardLib] Received message:', event.data);
      if (event.data && event.data.type === 'POST_CARD') {
        console.log('[CardLib] Initiating backend API call with card:', event.data.card);
        postCard(event.data.card, (err, data) => {
          if (err) {
            window.parent.postMessage({ type: 'CARD_ERROR', error: 'Failed to save card.' }, '*');
          } else {
            window.parent.postMessage({ type: 'CARD_SAVED', card: data }, '*');
          }
        });
      }
      if (event.data && event.data.type === 'GET_CARDS') {
        console.log('[CardLib] GET_CARDS request received');
        getCards((err, data) => {
          if (err) {
            window.parent.postMessage({ type: 'CARD_ERROR', error: 'Failed to fetch cards.' }, '*');
          } else {
            window.parent.postMessage({ type: 'CARDS_LIST', cards: data }, '*');
          }
        });
      }
    });

  function postCard(cardData, callback) {
    fetch(`${API_BASE}/cards/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cardData),
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => callback(null, data))
      .catch(err => callback(err));
  }

  function getCards(callback) {
    fetch(`${API_BASE}/cards/`, {
      method: 'GET',
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => callback(null, data))
      .catch(err => callback(err));
  }

  window.CardAPI = {
    postCard,
    getCards,
  };
})(window);
