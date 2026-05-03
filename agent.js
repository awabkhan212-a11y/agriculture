/**
 * Multi-Agent System Logic for Agriculture Crop Disease Detection
 */

const KNOWLEDGE_BASE = {
    yellow_leaves: {
        diagnosis: "Nutrient Deficiency (likely Nitrogen or Iron)",
        treatment: "Apply balanced NPK fertilizer and ensure proper soil pH levels.",
        action: "Monitor leaf color daily for 10 days after fertilization. Avoid overwatering.",
        insight: "Chlorosis (yellowing) often indicates a lack of chlorophyll production due to low nutrient uptake or high soil alkalinity."
    },
    brown_spots: {
        diagnosis: "Fungal Infection (Leaf Spot / Blight)",
        treatment: "Apply organic fungicide (neem oil) or copper-based sprays. Remove infected debris.",
        action: "Improve air circulation around plants and avoid overhead watering to keep leaves dry.",
        insight: "Warm, humid conditions promote fungal spore germination on leaf surfaces, leading to necrotic spots."
    },
    wilting: {
        diagnosis: "Water Stress or Root Rot",
        treatment: "Check soil moisture. If dry, improve irrigation. If soggy, improve drainage immediately.",
        action: "Test soil drainage and check roots for mushiness or foul smell. Adjust watering schedule.",
        insight: "Wilting occurs when the plant loses turgor pressure, either from lack of water or damaged roots unable to absorb it."
    },
    white_powder: {
        diagnosis: "Powdery Mildew",
        treatment: "Spray a mixture of milk and water (1:9) or use a sulfur-based fungicide.",
        action: "Prune heavily affected areas and thin out plants to reduce humidity in the canopy.",
        insight: "Powdery mildew thrives in moderate temperatures and high humidity, appearing as fungal mycelium on the surface."
    },
    dryness: {
        diagnosis: "Environmental Drought or Heat Stress",
        treatment: "Increase deep watering frequency and apply a thick layer of organic mulch.",
        action: "Provide temporary shade during peak sun hours if possible. Check for spider mites.",
        insight: "Excessive evaporation and low soil moisture cause cells to desiccate, leading to brittle, dry foliage."
    }
};

class AgricultureAgentSystem {
    constructor() {
        this.currentDiagnosis = null;
    }

    /**
     * Input Agent: Validates and processes raw user input
     */
    processInput(crop, symptoms) {
        if (!crop || symptoms.length === 0) {
            throw new Error("Please select both a crop and at least one symptom.");
        }
        return { crop, symptoms };
    }

    /**
     * Diagnosis Agent: Rules-based mapping of symptoms to diseases
     */
    getDiagnosis(symptoms) {
        // Priority-based or multi-symptom aggregation
        // For simplicity, we'll take the primary symptom (first selected) 
        // but could be expanded to combine logic
        const primarySymptom = symptoms[0];
        return KNOWLEDGE_BASE[primarySymptom] || null;
    }

    /**
     * Insight Agent: Explains the logic and provides deeper context
     */
    generateInsight(diagnosisData) {
        return diagnosisData.insight;
    }

    /**
     * Treatment Agent: Provides specific remedies
     */
    getTreatment(diagnosisData) {
        return diagnosisData.treatment;
    }

    /**
     * Action Agent: Suggests operational next steps
     */
    getNextSteps(diagnosisData) {
        return diagnosisData.action;
    }

    /**
     * Main Orchestrator: Runs the multi-agent pipeline
     */
    async analyze(crop, symptoms) {
        // Simulate thinking time for "Agent Coordination"
        await new Promise(resolve => setTimeout(resolve, 1500));

        // 1. Input Agent
        const data = this.processInput(crop, symptoms);

        // 2. Diagnosis Agent
        const diagnosisData = this.getDiagnosis(data.symptoms);

        if (!diagnosisData) {
            return {
                diagnosis: "Unknown Condition",
                treatment: "Consult a local agricultural expert.",
                action: "Isolate the plant to prevent potential spread.",
                insight: "The combination of symptoms does not match our current rule-based knowledge base."
            };
        }

        // Return compiled results from all agents
        const result = {
            crop: data.crop,
            diagnosis: diagnosisData.diagnosis,
            treatment: this.getTreatment(diagnosisData),
            action: this.getNextSteps(diagnosisData),
            insight: this.generateInsight(diagnosisData)
        };

        // Save to localStorage
        localStorage.setItem('last_diagnosis', JSON.stringify(result));
        
        return result;
    }
}

// Export for use in app.js
window.AgriAgent = new AgricultureAgentSystem();
