/**
 * Calculates the score and percentage for a given section.
 * @param {Array<string>} fieldValues - The values of the dropdowns for the section.
 * @param {Array<object>} options - The options array from CONSTANTS (e.g., PROCESS_COMPLIANCE_OPTIONS).
 * @param {number} maxPoints - The maximum points for a single option (e.g., 5).
 * @returns {{score: number, percentage: string}}
 */
export const calculateScoreAndPercentage = (fieldValues, options, maxPoints) => {
    const scoresMap = new Map(
        options.map((option, index) => [option.value, maxPoints - index])
    );

    const score = fieldValues.reduce(
        (acc, value) => acc + (scoresMap.get(value) || 0),
        0
    );

    const maxScore = fieldValues.length * maxPoints;
    if (maxScore === 0 || score === 0) {
        return { score, percentage: '0%' };
    }

    const percentageValue = (score / maxScore) * 100;
    const percentage = `${percentageValue.toFixed(0)}%`;

    return { score, percentage };
};
