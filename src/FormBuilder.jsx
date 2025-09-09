import React, { useState } from "react";
import "./FormBuilder.css";
import {
  FaHeading,
  FaParagraph,
  FaRegCheckSquare,
  FaRegCircle,
  FaRegCalendarAlt,
  FaRegEnvelope,
  FaSignature,
  FaUpload,
  FaCheck,
  FaRegEyeSlash,
  FaPuzzlePiece,
  FaTable,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import { FiCode, FiGrid } from "react-icons/fi";
import { MdTextFields, MdNumbers, MdTextSnippet, MdOutlineListAlt } from "react-icons/md";
import { BiSquare } from "react-icons/bi";

// Field configuration
const fieldsList = [
  { type: "Heading", icon: <FaHeading /> },
  { type: "Paragraph", icon: <FaParagraph /> },
  { type: "Text Field", icon: <MdTextFields /> },
  { type: "Number Field", icon: <MdNumbers /> },
  { type: "Date Field", icon: <FaRegCalendarAlt /> },
  { type: "Email Field", icon: <FaRegEnvelope /> },
  { type: "Text Area", icon: <MdTextSnippet /> },
  { type: "Checkboxes", icon: <FaRegCheckSquare /> },
  { type: "Radio Buttons", icon: <FaRegCircle /> },
  { type: "Select List", icon: <MdOutlineListAlt /> },
  { type: "Hidden Field", icon: <FaRegEyeSlash /> },
  { type: "File Upload", icon: <FaUpload /> },
  { type: "Signature", icon: <FaSignature /> },
  { type: "Snippet", icon: <FiCode /> },
  { type: "reCaptcha", icon: <FiGrid /> },
  { type: "Page Break", icon: <BiSquare /> },
  { type: "Spacer", icon: <FaPuzzlePiece /> },
  { type: "Matrix Field", icon: <FaTable /> },
  { type: "Submit", icon: <FaCheck /> },
];

// Helper functions
const uniqueId = () => Math.random().toString(36).substr(2, 9);

// Field Renderer Component
const FieldRenderer = ({ field, rowId, colId, view, onEdit, onDelete, options }) => {
  const renderFieldContent = () => {
    switch (field.type) {
      case "Heading":
        return <h2>{options.text || "Heading"}</h2>;
      case "Paragraph":
        return <p>{options.text || "This is a paragraph"}</p>;
      case "Text Field":
        return (
          <>
            <label className="field-label">{options.label || "Text Field"}</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder={options.placeholder || ""}
              required={options.required || false}
            />
          </>
        );
      case "Number Field":
        return (
          <>
            <label className="field-label">{options.label || "Number Field"}</label>
            <input 
              type="number" 
              className="form-control" 
              placeholder={options.placeholder || ""}
              min={options.min || ""}
              max={options.max || ""}
              required={options.required || false}
            />
          </>
        );
      case "Date Field":
        return (
          <>
            <label className="field-label">{options.label || "Date Field"}</label>
            <input 
              type="date" 
              className="form-control" 
              required={options.required || false}
            />
          </>
        );
      case "Email Field":
        return (
          <>
            <label className="field-label">{options.label || "Email Field"}</label>
            <input 
              type="email" 
              className="form-control" 
              placeholder={options.placeholder || ""}
              required={options.required || false}
            />
          </>
        );
      case "Text Area":
        return (
          <>
            <label className="field-label">{options.label || "Text Area"}</label>
            <textarea 
              className="form-control" 
              placeholder={options.placeholder || ""}
              rows={options.rows || 3}
              required={options.required || false}
            ></textarea>
          </>
        );
      case "Checkboxes":
        return (
          <>
            <label className="field-label">{options.label || "Checkboxes"}</label>
            <div>
              {options.options && options.options.length > 0 ? (
                options.options.map((option, index) => (
                  <label key={index} className="checkbox-option">
                    <input type="checkbox" name={`checkbox-${field.id}`} value={option} /> {option}
                  </label>
                ))
              ) : (
                <>
                  <label className="checkbox-option">
                    <input type="checkbox" name={`checkbox-${field.id}`} value="Option 1" /> Option 1
                  </label>
                  <label className="checkbox-option">
                    <input type="checkbox" name={`checkbox-${field.id}`} value="Option 2" /> Option 2
                  </label>
                </>
              )}
            </div>
          </>
        );
      case "Radio Buttons":
        return (
          <>
            <label className="field-label">{options.label || "Radio Buttons"}</label>
            <div>
              {options.options && options.options.length > 0 ? (
                options.options.map((option, index) => (
                  <label key={index} className="radio-option">
                    <input type="radio" name={`radio-${field.id}`} value={option} /> {option}
                  </label>
                ))
              ) : (
                <>
                  <label className="radio-option">
                    <input type="radio" name={`radio-${field.id}`} value="Option 1" /> Option 1
                  </label>
                  <label className="radio-option">
                    <input type="radio" name={`radio-${field.id}`} value="Option 2" /> Option 2
                  </label>
                </>
              )}
            </div>
          </>
        );
      case "Select List":
        return (
          <>
            <label className="field-label">{options.label || "Select List"}</label>
            <select className="form-control" required={options.required || false}>
              {options.options && options.options.length > 0 ? (
                options.options.map((option, index) => (
                  <option key={index} value={option}>{option}</option>
                ))
              ) : (
                <>
                  <option>Option 1</option>
                  <option>Option 2</option>
                </>
              )}
            </select>
          </>
        );
      case "Hidden Field":
        return <input type="hidden" value={options.value || ""} />;
      case "File Upload":
        return (
          <>
            <label className="field-label">{options.label || "File Upload"}</label>
            <input 
              type="file" 
              className="form-control" 
              accept={options.accept || "*"}
              required={options.required || false}
            />
          </>
        );
      case "Signature":
        return (
          <>
            <label className="field-label">{options.label || "Signature"}</label>
            <div className="signature-pad">
              {view === "preview" ? "Sign here" : "Signature field"}
            </div>
          </>
        );
      case "Snippet":
        return <div className="snippet-field">{options.code || "<Snippet>"}</div>;
      case "reCaptcha":
        return (
          <div className="recaptcha-field">
            reCaptcha Widget
          </div>
        );
      case "Page Break":
        return <hr className="page-break" />;
      case "Spacer":
        return <div className="spacer-field" style={{ height: options.height || "20px" }}></div>;
      case "Matrix Field":
        return (
          <>
            <label className="field-label">{options.label || "Matrix Field"}</label>
            <div className="matrix-field">
              <table>
                <thead>
                  <tr>
                    <th></th>
                    {options.columns && options.columns.length > 0 ? (
                      options.columns.map((col, index) => (
                        <th key={index}>{col}</th>
                      ))
                    ) : (
                      <>
                        <th>Column 1</th>
                        <th>Column 2</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {options.rows && options.rows.length > 0 ? (
                    options.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        <td>{row}</td>
                        {options.columns && options.columns.map((col, colIndex) => (
                          <td key={colIndex}>
                            <input type="radio" name={`matrix-${field.id}-${rowIndex}`} />
                          </td>
                        ))}
                      </tr>
                    ))
                  ) : (
                    <>
                      <tr>
                        <td>Row 1</td>
                        <td>
                          <input type="radio" name={`matrix-${field.id}-0`} />
                        </td>
                        <td>
                          <input type="radio" name={`matrix-${field.id}-0`} />
                        </td>
                      </tr>
                      <tr>
                        <td>Row 2</td>
                        <td>
                          <input type="radio" name={`matrix-${field.id}-1`} />
                        </td>
                        <td>
                          <input type="radio" name={`matrix-${field.id}-1`} />
                        </td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </>
        );
      case "Submit":
        return (
          <button 
            type="submit" 
            className="btn btn-primary submit-btn"
            style={{ backgroundColor: options.color || "#007bff" }}
          >
            {options.text || "Submit"}
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="field-wrapper">
      {renderFieldContent()}
      {view === "builder" && (
        <div className="field-actions">
          <button onClick={() => onEdit(field.id, rowId, colId)}>
            <FaEdit />
          </button>
          <button onClick={() => onDelete(field.id, rowId, colId)}>
            <FaTrash />
          </button>
        </div>
      )}
    </div>
  );
};

// Field Editor Modal Component
const FieldEditorModal = ({ editingField, onClose, onSave, onFieldOptionChange }) => {
  if (!editingField) return null;

  const renderFieldEditor = () => {
    switch (editingField.type) {
      case "Heading":
      case "Paragraph":
        return (
          <div className="form-group">
            <label>Text:</label>
            <input
              type="text"
              value={editingField.options.text || ""}
              onChange={(e) => onFieldOptionChange('text', e.target.value)}
            />
          </div>
        );
      case "Text Field":
      case "Number Field":
      case "Email Field":
      case "Text Area":
      case "File Upload":
      case "Select List":
        return (
          <>
            <div className="form-group">
              <label>Label:</label>
              <input
                type="text"
                value={editingField.options.label || ""}
                onChange={(e) => onFieldOptionChange('label', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Placeholder:</label>
              <input
                type="text"
                value={editingField.options.placeholder || ""}
                onChange={(e) => onFieldOptionChange('placeholder', e.target.value)}
              />
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={editingField.options.required || false}
                  onChange={(e) => onFieldOptionChange('required', e.target.checked)}
                />
                Required
              </label>
            </div>
            {editingField.type === "Select List" && (
              <div className="form-group">
                <label>Options (comma separated):</label>
                <input
                  type="text"
                  value={editingField.options.options ? editingField.options.options.join(", ") : ""}
                  onChange={(e) => onFieldOptionChange('options', e.target.value.split(",").map(item => item.trim()))}
                />
              </div>
            )}
            {editingField.type === "Number Field" && (
              <>
                <div className="form-group">
                  <label>Minimum:</label>
                  <input
                    type="number"
                    value={editingField.options.min || ""}
                    onChange={(e) => onFieldOptionChange('min', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Maximum:</label>
                  <input
                    type="number"
                    value={editingField.options.max || ""}
                    onChange={(e) => onFieldOptionChange('max', e.target.value)}
                  />
                </div>
              </>
            )}
            {editingField.type === "Text Area" && (
              <div className="form-group">
                <label>Rows:</label>
                <input
                  type="number"
                  value={editingField.options.rows || 3}
                  onChange={(e) => onFieldOptionChange('rows', parseInt(e.target.value))}
                />
              </div>
            )}
            {editingField.type === "File Upload" && (
              <div className="form-group">
                <label>Accept file types:</label>
                <input
                  type="text"
                  value={editingField.options.accept || "*"}
                  onChange={(e) => onFieldOptionChange('accept', e.target.value)}
                />
              </div>
            )}
          </>
        );
      case "Checkboxes":
      case "Radio Buttons":
        return (
          <>
            <div className="form-group">
              <label>Label:</label>
              <input
                type="text"
                value={editingField.options.label || ""}
                onChange={(e) => onFieldOptionChange('label', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Options (comma separated):</label>
              <input
                type="text"
                value={editingField.options.options ? editingField.options.options.join(", ") : ""}
                onChange={(e) => onFieldOptionChange('options', e.target.value.split(",").map(item => item.trim()))}
              />
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={editingField.options.required || false}
                  onChange={(e) => onFieldOptionChange('required', e.target.checked)}
                />
                Required
              </label>
            </div>
          </>
        );
      case "Hidden Field":
        return (
          <div className="form-group">
            <label>Value:</label>
            <input
              type="text"
              value={editingField.options.value || ""}
              onChange={(e) => onFieldOptionChange('value', e.target.value)}
            />
          </div>
        );
      case "Signature":
        return (
          <div className="form-group">
            <label>Label:</label>
            <input
              type="text"
              value={editingField.options.label || ""}
              onChange={(e) => onFieldOptionChange('label', e.target.value)}
            />
          </div>
        );
      case "Snippet":
        return (
          <div className="form-group">
            <label>Code:</label>
            <textarea
              value={editingField.options.code || ""}
              onChange={(e) => onFieldOptionChange('code', e.target.value)}
              rows={5}
            />
          </div>
        );
      case "Spacer":
        return (
          <div className="form-group">
            <label>Height (px):</label>
            <input
              type="number"
              value={editingField.options.height || 20}
              onChange={(e) => onFieldOptionChange('height', parseInt(e.target.value))}
            />
          </div>
        );
      case "Matrix Field":
        return (
          <>
            <div className="form-group">
              <label>Label:</label>
              <input
                type="text"
                value={editingField.options.label || ""}
                onChange={(e) => onFieldOptionChange('label', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Rows (comma separated):</label>
              <input
                type="text"
                value={editingField.options.rows ? editingField.options.rows.join(", ") : ""}
                onChange={(e) => onFieldOptionChange('rows', e.target.value.split(",").map(item => item.trim()))}
              />
            </div>
            <div className="form-group">
              <label>Columns (comma separated):</label>
              <input
                type="text"
                value={editingField.options.columns ? editingField.options.columns.join(", ") : ""}
                onChange={(e) => onFieldOptionChange('columns', e.target.value.split(",").map(item => item.trim()))}
              />
            </div>
          </>
        );
      case "Submit":
        return (
          <>
            <div className="form-group">
              <label>Button Text:</label>
              <input
                type="text"
                value={editingField.options.text || ""}
                onChange={(e) => onFieldOptionChange('text', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Button Color:</label>
              <input
                type="color"
                value={editingField.options.color || "#007bff"}
                onChange={(e) => onFieldOptionChange('color', e.target.value)}
              />
            </div>
          </>
        );
      default:
        return <p>No configuration options available for this field type.</p>;
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Edit {editingField.type}</h2>
        {renderFieldEditor()}
        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button onClick={onSave}>Save</button>
        </div>
      </div>
    </div>
  );
};

// Main Form Builder Component
const FormBuilder = () => {
  const [rows, setRows] = useState([]);
  const [dragging, setDragging] = useState(null);
  const [view, setView] = useState("builder");
  const [formName, setFormName] = useState("");
  const [isNamePromptVisible, setIsNamePromptVisible] = useState(true);
  const [editingField, setEditingField] = useState(null);
  const [fieldOptions, setFieldOptions] = useState({});

  const updateFieldOptions = (fieldId, options) => {
    setFieldOptions(prev => ({
      ...prev,
      [fieldId]: options
    }));
  };

  const getFieldOptions = (fieldId) => {
    return fieldOptions[fieldId] || {};
  };

  const handleFieldEdit = (fieldId, rowId, colId) => {
    const field = rows
      .find(row => row.id === rowId)
      ?.columns.find(col => col.id === colId)
      ?.fields.find(f => f.id === fieldId);
    
    if (field) {
      setEditingField({
        id: fieldId,
        rowId,
        colId,
        type: field.type,
        options: getFieldOptions(fieldId)
      });
    }
  };

  const handleFieldOptionChange = (key, value) => {
    setEditingField(prev => ({
      ...prev,
      options: {
        ...prev.options,
        [key]: value
      }
    }));
  };

  const handleFieldDelete = (fieldId, rowId, colId) => {
    setRows(prev => 
      prev.map(row => 
        row.id === rowId 
          ? {
              ...row,
              columns: row.columns.map(col => 
                col.id === colId 
                  ? {
                      ...col,
                      fields: col.fields.filter(field => field.id !== fieldId)
                    }
                  : col
              )
            }
          : row
      )
    );
  };

  const saveFieldOptions = () => {
    if (editingField) {
      updateFieldOptions(editingField.id, editingField.options);
      setEditingField(null);
    }
  };

  const handleDragStart = (field) => setDragging(field);

  const handleDrop = (rowId, colId) => {
    if (dragging) {
      setRows((prev) =>
        prev.map((row) =>
          row.id === rowId
            ? {
                ...row,
                columns: row.columns.map((col) =>
                  col.id === colId
                    ? { ...col, fields: [...col.fields, { id: uniqueId(), type: dragging.type }] }
                    : col
                ),
              }
            : row
        )
      );
      setDragging(null);
    }
  };

  const addRow = (cols = 2) => {
    const newRow = {
      id: uniqueId(),
      columns: Array.from({ length: cols }, (_, i) => ({
        id: uniqueId(),
        width: 100 / cols,
        fields: [],
      })),
    };
    setRows((prev) => [...prev, newRow]);
  };

  const deleteRow = (rowId) => {
    setRows((prevRows) => prevRows.filter((row) => row.id !== rowId));
  };

  const deleteColumn = (rowId, colId) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId ? { ...row, columns: row.columns.filter((col) => col.id !== colId) } : row
      )
    );
  };

  const handleWidthChange = (rowId, colId, width) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? { ...row, columns: row.columns.map((col) => (col.id === colId ? { ...col, width } : col)) }
          : row
      )
    );
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (formName.trim()) {
      setIsNamePromptVisible(false);
    }
  };

  const handleSave = () => {
    console.log("Form Saved:", { formName, rows, fieldOptions });
    alert("Form data has been saved! Check the browser console for details.");
  };

  return (
    <div className="builder-layout">
      <aside className="sidebar left">
        <h3>{formName || "Fields"}</h3>
        <div className="field-list">
          {fieldsList.map((field) => (
            <div 
              key={field.type} 
              draggable 
              onDragStart={() => handleDragStart(field)} 
              className="field-item"
            >
              <span>{field.icon}</span> {field.type}
            </div>
          ))}
        </div>
      </aside>

      {isNamePromptVisible ? (
        <div className="form-name-prompt-container">
          <form className="form-name-prompt" onSubmit={handleNameSubmit}>
            <h2>Name your form</h2>
            <p>Please enter a name for your new form to get started.</p>
            <input
              type="text"
              placeholder="Enter form name"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              required
            />
            <button type="submit">Start Building</button>
          </form>
        </div>
      ) : (
        <main className="form-canvas">
          <div className="form-canvas-header">
            <h3>{formName}</h3>
            {view === "builder" ? (
              <div className="canvas-controls">
                <button onClick={() => addRow(1)} className="btn">
                  + 1 Column
                </button>
                <button onClick={() => addRow(2)} className="btn">
                  + 2 Columns
                </button>
                <button onClick={() => addRow(3)} className="btn">
                  + 3 Columns
                </button>
                <button onClick={() => addRow(4)} className="btn">
                  + 4 Columns
                </button>
                <button onClick={() => setView("preview")} className="btn preview-btn">
                  Preview
                </button>
                <button onClick={handleSave} className="btn save-btn">
                  Save Form
                </button>
              </div>
            ) : (
              <button onClick={() => setView("builder")} className="btn back-btn">
                Back to Builder
              </button>
            )}
          </div>

          <div className="form-canvas-content">
            {view === "preview" ? (
              <form>
                {rows.map((row) => (
                  <div key={row.id} className="form-row">
                    {row.columns.map((col) => (
                      <div key={col.id} className="form-col" style={{ width: `${col.width}%` }}>
                        {col.fields.map((field) => (
                          <div key={field.id} className="form-field">
                            <FieldRenderer
                              field={field}
                              rowId={row.id}
                              colId={col.id}
                              view={view}
                              onEdit={handleFieldEdit}
                              onDelete={handleFieldDelete}
                              options={getFieldOptions(field.id)}
                            />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </form>
            ) : (
              rows.map((row) => (
                <div key={row.id} className="form-row">
                  <div className="row-tools">
                    <button className="delete-btn" onClick={() => deleteRow(row.id)}>
                      Delete Row
                    </button>
                  </div>
                  {row.columns.map((col) => (
                    <div
                      key={col.id}
                      className="form-col"
                      style={{ width: `${col.width}%` }}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDrop(row.id, col.id)}
                    >
                      <div className="col-header">
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={col.width}
                          onChange={(e) => handleWidthChange(row.id, col.id, e.target.value)}
                          title="Adjust Width"
                        />
                        <span>{col.width}%</span>
                        <button className="delete-btn small" onClick={() => deleteColumn(row.id, col.id)}>
                          ✖
                        </button>
                      </div>
                      {col.fields.length === 0 ? (
                        <div className="placeholder">➕ Drop field here</div>
                      ) : (
                        col.fields.map((field) => (
                          <div key={field.id} className="form-field">
                            <FieldRenderer
                              field={field}
                              rowId={row.id}
                              colId={col.id}
                              view={view}
                              onEdit={handleFieldEdit}
                              onDelete={handleFieldDelete}
                              options={getFieldOptions(field.id)}
                            />
                          </div>
                        ))
                      )}
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </main>
      )}
      <FieldEditorModal
        editingField={editingField}
        onClose={() => setEditingField(null)}
        onSave={saveFieldOptions}
        onFieldOptionChange={handleFieldOptionChange}
      />
    </div>
  );
};

export default FormBuilder;