import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { frameworks, standardLibraries } from './data/frameworks';
import { Framework, Library, Step, TestStep, OutputLanguage } from './types';
import { generateCode } from './utils/codeGenerator';
import { 
  Play, 
  Trash2, 
  Plus, 
  Settings, 
  Code, 
  BookOpen,
  ChevronDown,
  ChevronRight,
  Copy,
  Check
} from 'lucide-react';
import './App.css';

function App() {
  const [selectedFramework, setSelectedFramework] = useState<Framework>(frameworks[0]);
  const [libraries, setLibraries] = useState<Library[]>(standardLibraries);
  const [testSteps, setTestSteps] = useState<TestStep[]>([]);
  const [outputLanguage, setOutputLanguage] = useState<OutputLanguage>('typescript');
  const [expandedLibraries, setExpandedLibraries] = useState<Set<string>>(new Set(['selenium-web', 'playwright-web', 'cypress-web']));
  const [editingStep, setEditingStep] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const availableLibraries = libraries.filter(lib => lib.frameworkId === selectedFramework.id);
  const allSteps = availableLibraries.flatMap(lib => lib.steps);

  const handleFrameworkChange = (frameworkId: string) => {
    const framework = frameworks.find(f => f.id === frameworkId);
    if (framework) {
      setSelectedFramework(framework);
      setTestSteps([]);
    }
  };

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const { source, destination } = result;

    // Dragging from library to test builder
    if (source.droppableId === 'library' && destination.droppableId === 'builder') {
      const stepId = result.draggableId;
      const step = allSteps.find(s => s.id === stepId);
      if (!step) return;

      const newTestStep: TestStep = {
        id: `test-${Date.now()}-${Math.random()}`,
        stepId: step.id,
        stepName: step.name,
        parameters: step.parameters.reduce((acc, param) => {
          acc[param.id] = param.defaultValue || '';
          return acc;
        }, {} as Record<string, any>)
      };

      const newSteps = [...testSteps];
      newSteps.splice(destination.index, 0, newTestStep);
      setTestSteps(newSteps);
    }

    // Reordering within builder
    if (source.droppableId === 'builder' && destination.droppableId === 'builder') {
      const newSteps = Array.from(testSteps);
      const [removed] = newSteps.splice(source.index, 1);
      newSteps.splice(destination.index, 0, removed);
      setTestSteps(newSteps);
    }
  };

  const removeTestStep = (id: string) => {
    setTestSteps(testSteps.filter(step => step.id !== id));
  };

  const updateParameter = (testStepId: string, paramId: string, value: any) => {
    setTestSteps(testSteps.map(step => {
      if (step.id === testStepId) {
        return {
          ...step,
          parameters: {
            ...step.parameters,
            [paramId]: value
          }
        };
      }
      return step;
    }));
  };

  const toggleLibrary = (libraryId: string) => {
    const newExpanded = new Set(expandedLibraries);
    if (newExpanded.has(libraryId)) {
      newExpanded.delete(libraryId);
    } else {
      newExpanded.add(libraryId);
    }
    setExpandedLibraries(newExpanded);
  };

  const generatedCode = generateCode(testSteps, outputLanguage, allSteps, selectedFramework.id);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStepDefinition = (stepId: string): Step | undefined => {
    return allSteps.find(s => s.id === stepId);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="title">
            <Code className="title-icon" />
            TestForge
          </h1>
          <p className="subtitle">Visual Test Builder für Multiple Frameworks</p>
        </div>
      </header>

      <div className="main-container">
        {/* Framework Selection */}
        <div className="framework-selector">
          <label className="label">
            <Settings size={16} />
            Test Framework:
          </label>
          <select 
            value={selectedFramework.id} 
            onChange={(e) => handleFrameworkChange(e.target.value)}
            className="select"
          >
            {frameworks.map(framework => (
              <option key={framework.id} value={framework.id}>
                {framework.name}
              </option>
            ))}
          </select>
          <span className="framework-description">{selectedFramework.description}</span>
        </div>

        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="workspace">
            {/* Library Panel */}
            <div className="panel library-panel">
              <div className="panel-header">
                <BookOpen size={20} />
                <h2>Bibliotheken & Steps</h2>
              </div>
              <div className="panel-content">
                {availableLibraries.length === 0 ? (
                  <div className="empty-state">
                    <p>Keine Bibliotheken für dieses Framework verfügbar</p>
                  </div>
                ) : (
                  availableLibraries.map(library => (
                    <div key={library.id} className="library">
                      <div 
                        className="library-header"
                        onClick={() => toggleLibrary(library.id)}
                      >
                        {expandedLibraries.has(library.id) ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                        <span className="library-name">{library.name}</span>
                        {library.isStandard && (
                          <span className="badge">Standard</span>
                        )}
                      </div>
                      {expandedLibraries.has(library.id) && (
                        <Droppable droppableId="library" isDropDisabled={true}>
                          {(provided) => (
                            <div 
                              ref={provided.innerRef}
                              {...provided.droppableProps}
                              className="steps-list"
                            >
                              {library.steps.map((step, index) => (
                                <Draggable 
                                  key={step.id} 
                                  draggableId={step.id} 
                                  index={index}
                                >
                                  {(provided, snapshot) => (
                                    <div
                                      ref={provided.innerRef}
                                      {...provided.draggableProps}
                                      {...provided.dragHandleProps}
                                      className={`step-item ${snapshot.isDragging ? 'dragging' : ''}`}
                                    >
                                      <div className="step-name">{step.name}</div>
                                      <div className="step-description">{step.description}</div>
                                      <div className="step-category">{step.category}</div>
                                    </div>
                                  )}
                                </Draggable>
                              ))}
                              {provided.placeholder}
                            </div>
                          )}
                        </Droppable>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Test Builder Panel */}
            <div className="panel builder-panel">
              <div className="panel-header">
                <Play size={20} />
                <h2>Test Builder</h2>
                {testSteps.length > 0 && (
                  <span className="step-count">{testSteps.length} Steps</span>
                )}
              </div>
              <div className="panel-content">
                <Droppable droppableId="builder">
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`builder-area ${snapshot.isDraggingOver ? 'drag-over' : ''} ${testSteps.length === 0 ? 'empty' : ''}`}
                    >
                      {testSteps.length === 0 ? (
                        <div className="empty-state">
                          <Plus size={48} />
                          <p>Ziehen Sie Steps hierher um einen Test zu erstellen</p>
                        </div>
                      ) : (
                        testSteps.map((testStep, index) => {
                          const stepDef = getStepDefinition(testStep.stepId);
                          if (!stepDef) return null;

                          return (
                            <Draggable 
                              key={testStep.id} 
                              draggableId={testStep.id} 
                              index={index}
                            >
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  className={`test-step ${snapshot.isDragging ? 'dragging' : ''}`}
                                >
                                  <div className="test-step-header" {...provided.dragHandleProps}>
                                    <span className="step-number">{index + 1}</span>
                                    <span className="step-name">{testStep.stepName}</span>
                                    <button
                                      className="btn-icon"
                                      onClick={() => removeTestStep(testStep.id)}
                                      title="Entfernen"
                                    >
                                      <Trash2 size={16} />
                                    </button>
                                  </div>
                                  {stepDef.parameters.length > 0 && (
                                    <div className="test-step-params">
                                      {stepDef.parameters.map(param => (
                                        <div key={param.id} className="param-field">
                                          <label className="param-label">
                                            {param.name}
                                            {param.required && <span className="required">*</span>}
                                          </label>
                                          {param.type === 'boolean' ? (
                                            <input
                                              type="checkbox"
                                              checked={testStep.parameters[param.id] || false}
                                              onChange={(e) => updateParameter(testStep.id, param.id, e.target.checked)}
                                              className="checkbox"
                                            />
                                          ) : param.type === 'number' ? (
                                            <input
                                              type="number"
                                              value={testStep.parameters[param.id] || ''}
                                              onChange={(e) => updateParameter(testStep.id, param.id, e.target.value)}
                                              className="input"
                                              placeholder={param.defaultValue?.toString()}
                                            />
                                          ) : (
                                            <input
                                              type="text"
                                              value={testStep.parameters[param.id] || ''}
                                              onChange={(e) => updateParameter(testStep.id, param.id, e.target.value)}
                                              className="input"
                                              placeholder={param.defaultValue?.toString() || `Enter ${param.name}`}
                                            />
                                          )}
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              )}
                            </Draggable>
                          );
                        })
                      )}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            </div>

            {/* Code Output Panel */}
            <div className="panel code-panel">
              <div className="panel-header">
                <Code size={20} />
                <h2>Generierter Code</h2>
                <div className="language-selector">
                  <select 
                    value={outputLanguage} 
                    onChange={(e) => setOutputLanguage(e.target.value as OutputLanguage)}
                    className="select-small"
                  >
                    <option value="java">Java</option>
                    <option value="typescript">TypeScript</option>
                    <option value="cucumber">Cucumber</option>
                  </select>
                  <button
                    className="btn-icon"
                    onClick={copyToClipboard}
                    title="In Zwischenablage kopieren"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
              <div className="panel-content">
                <pre className="code-output">
                  <code>{generatedCode}</code>
                </pre>
              </div>
            </div>
          </div>
        </DragDropContext>
      </div>
    </div>
  );
}

export default App;

