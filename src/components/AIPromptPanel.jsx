// AI Prompt Panel
const AIPromptPanel = ({ onGenerate, isGenerating }) => {
  const [prompt, setPrompt] = useState('');

  const handleGenerate = () => {
    if (prompt.trim()) {
      onGenerate(prompt);
    }
  };

  return (
    <div style={{
      padding: '20px',
      background: '#f0f9ff',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ 
        margin: '0 0 15px 0', 
        fontSize: '18px', 
        color: '#333',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <Wand2 size={20} />
        AI Coloring Book
      </h3>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>
        Generate an outline to color in! Try: "cute puppy", "space rocket", "flower garden"
      </p>
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
          placeholder="Enter what you want to color..."
          disabled={isGenerating}
          style={{
            flex: 1,
            padding: '12px',
            border: '2px solid #ddd',
            borderRadius: '6px',
            fontSize: '14px',
            outline: 'none',
            transition: 'border 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#6366f1'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        />
        <button
          onClick={handleGenerate}
          disabled={isGenerating || !prompt.trim()}
          style={{
            padding: '12px 24px',
            background: isGenerating || !prompt.trim() ? '#cbd5e1' : '#6366f1',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: isGenerating || !prompt.trim() ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Wand2 size={18} />
          {isGenerating ? 'Generating...' : 'Generate'}
        </button>
      </div>
    </div>
  );
};
