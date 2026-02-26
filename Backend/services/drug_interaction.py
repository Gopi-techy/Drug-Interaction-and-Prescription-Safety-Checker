from typing import List, Dict

class DrugInteractionChecker:
    """Service for checking drug interactions"""
    
    def __init__(self):
        # This is a simple mock database of drug interactions
        self.interactions = {
            "warfarin": ["aspirin", "ibuprofen"],
            "aspirin": ["warfarin", "heparin"],
            "metformin": ["alcohol"],
            "lisinopril": ["potassium"],
        }
    
    def check_interactions(self, drugs: List[str]) -> Dict:
        """Check for interactions between drugs"""
        interactions_found = []
        risk_level = "low"
        
        for i, drug1 in enumerate(drugs):
            for drug2 in drugs[i+1:]:
                if drug1.lower() in self.interactions:
                    if drug2.lower() in self.interactions[drug1.lower()]:
                        interactions_found.append({
                            "drug1": drug1,
                            "drug2": drug2,
                            "severity": "high",
                            "description": f"Interaction detected between {drug1} and {drug2}"
                        })
                        risk_level = "high"
        
        return {
            "has_interactions": len(interactions_found) > 0,
            "interactions": interactions_found,
            "risk_level": risk_level,
            "recommendations": self._get_recommendations(interactions_found)
        }
    
    def _get_recommendations(self, interactions: List[Dict]) -> List[str]:
        """Generate recommendations based on interactions"""
        if not interactions:
            return ["No significant interactions found. Safe to prescribe."]
        
        recommendations = []
        for interaction in interactions:
            recommendations.append(
                f"Consider alternative to {interaction['drug1']} or {interaction['drug2']}"
            )
        
        return recommendations

drug_interaction_checker = DrugInteractionChecker()
