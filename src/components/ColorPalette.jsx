
// Color Palette Component
const ColorPalette = ({ colors, selectedColor, onColorSelect, onGenerateNew }) => {
  return (
    <div style={{ 
      padding: '20px', 
      background: '#f8f9fa', 
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '15px'
      }}>
        <h3 style={{ margin: 0, fontSize: '18px', color: '#333' }}>Color Palette</h3>
        <button
          onClick={onGenerateNew}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            padding: '8px 16px',
            background: '#6366f1',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            transition: 'background 0.2s'
          }}
          onMouseOver={(e) => e.target.style.background = '#4f46e5'}
          onMouseOut={(e) => e.target.style.background = '#6366f1'}
        >
          <Palette size={16} />
          Generate
        </button>
      </div>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {colors.map((clr, idx) => (
          <div
            key={idx}
            onClick={() => onColorSelect(clr)}
            style={{
              width: '60px',
              height: '60px',
              background: clr,
              borderRadius: '8px',
              cursor: 'pointer',
              border: selectedColor === clr ? '4px solid #333' : '2px solid #ddd',
              transition: 'transform 0.2s, border 0.2s',
              boxShadow: selectedColor === clr ? '0 4px 12px rgba(0,0,0,0.2)' : '0 2px 4px rgba(0,0,0,0.1)'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          />
        ))}
      </div>
    </div>
  );
};