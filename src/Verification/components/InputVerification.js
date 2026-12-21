import React, { useState } from 'react';
import './Verification.css';

const DUMMY_CERTIFICATES = {
  'SA-TNG-291598': {
    name: 'FAZAL ULLAH TAJ MUHAMMAD KHAN',
    iqama: '2593408590',
    course: 'DEFENSIVE DRIVING',
    cardNo: 'SA-TNG-291598',
    issued: '13-09-2026',
    expiry: '12-09-2028',
    levelModel: 'NA',
  },
  'SA-TNG-100001': {
    name: 'AHMED BIN SALEM AL-QAHTANI',
    iqama: '2489102345',
    course: 'RIGGING & LIFTING',
    cardNo: 'SA-TNG-100001',
    issued: '01-02-2026',
    expiry: '31-01-2028',
    levelModel: 'LEVEL 2',
  },
  'SA-TNG-100002': {
    name: 'MUHAMMAD TARIQ KHAN',
    iqama: '2511223344',
    course: 'WORKING AT HEIGHT',
    cardNo: 'SA-TNG-100002',
    issued: '15-05-2026',
    expiry: '14-05-2028',
    levelModel: 'NA',
  },
};

const InputVerification = () => {
  const [inputValue, setInputValue] = useState('SA-TNG-291598');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleVerify = () => {
    const query = inputValue.trim().toUpperCase();

    if (!query) {
      setResult(null);
      setError('Please enter a certificate number');
      return;
    }

    const matchedRecord = DUMMY_CERTIFICATES[query];

    if (!matchedRecord) {
      setResult(null);
      setError('No record found for this Certificate No. or Sticker No.');
      return;
    }

    setError('');
    setResult(matchedRecord);
  };

  const fields = result
    ? [
        { label: 'Name', value: result.name },
        { label: 'IqamaNo/ID', value: result.iqama },
        { label: 'Course Name', value: result.course },
        { label: 'Card No', value: result.cardNo },
        { label: 'Issued Date', value: result.issued },
        { label: 'Expiry Date', value: result.expiry },
        { label: 'Level /Model', value: result.levelModel },
      ]
    : [];

  return (
    <div className="verify-wrapper">
      <div className="verify-box">
        <div className="verify-input-group">
          <input
            type="text"
            placeholder="Enter Certificate No. or Sticker No."
            className="verify-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleVerify();
            }}
          />
          <button type="button" className="verify-button" onClick={handleVerify}>
            Verify
          </button>
        </div>

        {error && (
          <p className="confirmation-message confirmation-error">
            {error}
          </p>
        )}

        {result && (
          <>
            <p className="confirmation-message">
              Standard Arabia confirms below candidate successfully completed training and certification
            </p>

            <div className="verification-results-wrap">
              <p className="verification-title">Verification Data</p>

              <div className="verification-table-scroll">
                <table className="verification-table-top">
                  <thead>
                    <tr>
                      {fields.map((field) => (
                        <th key={field.label}>{field.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      {fields.map((field) => (
                        <td key={field.label}>{field.value}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="verification-stack">
                {fields.map((field) => (
                  <div className="verification-card" key={field.label}>
                    <div className="verification-card-label">{field.label}</div>
                    <div className="verification-card-value">{field.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default InputVerification;