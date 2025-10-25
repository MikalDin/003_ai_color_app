// Toolbar Component
const Toolbar = ({ tool, setTool, brushSize, setBrushSize, onClear, onDownload, canUndo, canRedo, onUndo, onRedo }) => {
  return (
    <div style={{ 
      display: 'flex', 
      gap: '15px', 
      alignItems: 'center',
      padding: '15px',
      background: '#ffffff',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      flexWrap: 'wrap'
    }}>
      <button
        onClick={() => setTool('brush')}
        style={{
          padding: '10px 20px',
          background: tool === 'brush' ? '#6366f1' : '#e5e7eb',
          color: tool === 'brush' ? 'white' : '#333',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          fontWeight: '500'
        }}
      >
        <Palette size={18} />
        Brush
      </button>
      
      <button
        onClick={() => setTool('eraser')}
        style={{
          padding: '10px 20px',
          background: tool === 'eraser' ? '#6366f1' : '#e5e7eb',
          color: tool === 'eraser' ? 'white' : '#333',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          fontWeight: '500'
        }}
      >
        <Eraser size={18} />
        Eraser
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>Size:</label>
        <input
          type="range"
          min="1"
          max="50"
          value={brushSize}
          onChange={(e) => setBrushSize(Number(e.target.value))}
          style={{ width: '100px' }}
        />
        <span style={{ fontSize: '14px', color: '#666', minWidth: '30px' }}>{brushSize}px</span>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginLeft: 'auto' }}>
        <button
          onClick={onUndo}
          disabled={!canUndo}
          style={{
            padding: '10px',
            background: canUndo ? '#6366f1' : '#e5e7eb',
            color: canUndo ? 'white' : '#999',
            border: 'none',
            borderRadius: '6px',
            cursor: canUndo ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <Undo size={18} />
        </button>
        
        <button
          onClick={onRedo}
          disabled={!canRedo}
          style={{
            padding: '10px',
            background: canRedo ? '#6366f1' : '#e5e7eb',
            color: canRedo ? 'white' : '#999',
            border: 'none',
            borderRadius: '6px',
            cursor: canRedo ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <Redo size={18} />
        </button>

        <button
          onClick={onClear}
          style={{
            padding: '10px 20px',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontWeight: '500'
          }}
        >
          <Trash2 size={18} />
          Clear
        </button>

        <button
          onClick={onDownload}
          style={{
            padding: '10px 20px',
            background: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontWeight: '500'
          }}
        >
          <Download size={18} />
          Download
        </button>
      </div>
    </div>
  );
};