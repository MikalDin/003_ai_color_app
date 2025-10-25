export default function App() {
  const [mode, setMode] = useState('draw'); // 'draw' or 'coloringbook'
  const [colors, setColors] = useState(generateColorScheme());
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [tool, setTool] = useState('brush');
  const [brushSize, setBrushSize] = useState(5);
  const [clearTrigger, setClearTrigger] = useState(0);
  const [undoTrigger, setUndoTrigger] = useState(0);
  const [redoTrigger, setRedoTrigger] = useState(0);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [aiOutline, setAiOutline] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const canvasRef = useRef(null);

  const handleGenerateNewPalette = () => {
    const newColors = generateColorScheme();
    setColors(newColors);
    setSelectedColor(newColors[0]);
  };

  const handleClear = () => {
    setClearTrigger(prev => prev + 1);
  };

  const handleDownload = () => {
    const canvas = document.querySelector('canvas');
    const link = document.createElement('a');
    link.download = `artwork-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const handleHistoryChange = (undo, redo) => {
    setCanUndo(undo);
    setCanRedo(redo);
  };

  const handleAIGenerate = async (prompt) => {
    setIsGenerating(true);
    
    try {
      // Create a simple outline using Claude's API
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `Create a simple SVG outline drawing of "${prompt}" suitable for a coloring book. The SVG should be 800x600, with black outlines only (no fills), simple shapes, and clear areas to color in. Respond with ONLY the SVG code, no explanation.`
            }
          ]
        })
      });

      const data = await response.json();
      const svgText = data.content[0].text.replace(/```svg|```/g, '').trim();
      
      // Convert SVG to data URL
      const blob = new Blob([svgText], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      
      setAiOutline(url);
      setIsGenerating(false);
    } catch (error) {
      console.error('AI generation error:', error);
      alert('Failed to generate outline. Please try again.');
      setIsGenerating(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '30px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h1 style={{ 
          color: 'white', 
          textAlign: 'center', 
          marginBottom: '30px',
          fontSize: '36px',
          textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
        }}>
          AI Color & Pixel Art Studio
        </h1>

        {/* Mode Toggle */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '30px',
          gap: '15px'
        }}>
          <button
            onClick={() => setMode('draw')}
            style={{
              padding: '12px 30px',
              background: mode === 'draw' ? 'white' : 'rgba(255,255,255,0.3)',
              color: mode === 'draw' ? '#667eea' : 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '600',
              transition: 'all 0.3s'
            }}
          >
            Free Draw Mode
          </button>
          <button
            onClick={() => setMode('coloringbook')}
            style={{
              padding: '12px 30px',
              background: mode === 'coloringbook' ? 'white' : 'rgba(255,255,255,0.3)',
              color: mode === 'coloringbook' ? '#667eea' : 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '600',
              transition: 'all 0.3s'
            }}
          >
            AI Coloring Book
          </button>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 300px',
          gap: '20px'
        }}>
          {/* Left Side - Canvas and Toolbar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <Toolbar
              tool={tool}
              setTool={setTool}
              brushSize={brushSize}
              setBrushSize={setBrushSize}
              onClear={handleClear}
              onDownload={handleDownload}
              canUndo={canUndo}
              canRedo={canRedo}
              onUndo={() => setUndoTrigger(prev => prev + 1)}
              onRedo={() => setRedoTrigger(prev => prev + 1)}
            />
            
            <div style={{ 
              background: 'white', 
              padding: '20px', 
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}>
              <Canvas
                color={selectedColor}
                tool={tool}
                brushSize={brushSize}
                onHistoryChange={handleHistoryChange}
                clearTrigger={clearTrigger}
                undoTrigger={undoTrigger}
                redoTrigger={redoTrigger}
                aiOutline={aiOutline}
              />
            </div>
          </div>

          {/* Right Side - Color Palette and AI Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <ColorPalette
              colors={colors}
              selectedColor={selectedColor}
              onColorSelect={setSelectedColor}
              onGenerateNew={handleGenerateNewPalette}
            />
            
            {mode === 'coloringbook' && (
              <AIPromptPanel
                onGenerate={handleAIGenerate}
                isGenerating={isGenerating}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}