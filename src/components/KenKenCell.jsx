import React from 'react';

const KenKenCell = ({
    r,
    c,
    value,
    cageId,
    isTopLeftOfCage,
    cageTarget,
    cageOp,
    borders,
    onChange,
    isFocused,
    isValid
}) => {
    // Determine border styles based on whether adjacent cells share the same cage
    const borderClasses = `
    ${borders.top ? 'border-t-2 border-t-slate-800' : 'border-t border-t-slate-300'}
    ${borders.right ? 'border-r-2 border-r-slate-800' : 'border-r border-r-slate-300'}
    ${borders.bottom ? 'border-b-2 border-b-slate-800' : 'border-b border-b-slate-300'}
    ${borders.left ? 'border-l-2 border-l-slate-800' : 'border-l border-l-slate-300'}
  `;

    const bgClass = isFocused
        ? 'bg-primary-100'
        : isValid === false
            ? 'bg-error-50'
            : 'bg-white';

    const textClass = isValid === false ? 'text-error-500' : 'text-slate-900';

    return (
        <div className={`relative flex items-center justify-center ${borderClasses} ${bgClass} transition-colors duration-200 aspect-square select-none group`}>
            {isTopLeftOfCage && (
                <span className="absolute top-0.5 left-1 text-[10px] sm:text-xs font-semibold text-slate-700 pointer-events-none">
                    {cageTarget}{cageOp}
                </span>
            )}
            <input
                type="text"
                inputMode="numeric"
                maxLength="1"
                value={value || ''}
                onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    if (isNaN(val)) onChange(0);
                    else onChange(val);
                }}
                className={`w-full h-full text-center text-xl sm:text-2xl md:text-3xl font-bold bg-transparent outline-none focus:ring-inset focus:ring-2 focus:ring-primary-500 ${textClass}`}
            />
        </div>
    );
};

export default KenKenCell;
