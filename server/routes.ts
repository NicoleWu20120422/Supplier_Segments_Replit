import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertSupplierSchema, supplierUpdateSchema, insertAlertSchema,
  insertSupplierFinancialsSchema, insertPerformanceMetricsSchema,
  insertSlaMetricsSchema, insertCostAnalysisSchema,
  insertRiskPredictionSchema, insertEnhancedAlertSchema
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Supplier routes
  app.get("/api/suppliers", async (req, res) => {
    try {
      const suppliers = await storage.getSuppliers();
      res.json(suppliers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch suppliers" });
    }
  });

  app.get("/api/suppliers/:id", async (req, res) => {
    try {
      const supplier = await storage.getSupplier(req.params.id);
      if (!supplier) {
        return res.status(404).json({ message: "Supplier not found" });
      }
      res.json(supplier);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch supplier" });
    }
  });

  app.post("/api/suppliers", async (req, res) => {
    try {
      const validatedData = insertSupplierSchema.parse(req.body);
      const supplier = await storage.createSupplier(validatedData);
      res.status(201).json(supplier);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid supplier data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create supplier" });
    }
  });

  app.put("/api/suppliers/:id", async (req, res) => {
    try {
      const validatedData = supplierUpdateSchema.parse(req.body);
      const supplier = await storage.updateSupplier(req.params.id, validatedData);
      if (!supplier) {
        return res.status(404).json({ message: "Supplier not found" });
      }
      res.json(supplier);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid supplier data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update supplier" });
    }
  });

  app.delete("/api/suppliers/:id", async (req, res) => {
    try {
      const success = await storage.deleteSupplier(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Supplier not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete supplier" });
    }
  });

  // Alert routes
  app.get("/api/alerts", async (req, res) => {
    try {
      const alerts = await storage.getAlerts();
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch alerts" });
    }
  });

  app.post("/api/alerts", async (req, res) => {
    try {
      const validatedData = insertAlertSchema.parse(req.body);
      const alert = await storage.createAlert(validatedData);
      res.status(201).json(alert);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid alert data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create alert" });
    }
  });

  app.patch("/api/alerts/:id/read", async (req, res) => {
    try {
      const success = await storage.markAlertAsRead(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Alert not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to mark alert as read" });
    }
  });

  app.delete("/api/alerts/:id", async (req, res) => {
    try {
      const success = await storage.deleteAlert(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Alert not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete alert" });
    }
  });

  // Analytics endpoints
  app.get("/api/analytics/overview", async (req, res) => {
    try {
      const suppliers = await storage.getSuppliers();
      const alerts = await storage.getAlerts();
      
      const totalSuppliers = suppliers.length;
      const totalSpend = suppliers.reduce((sum, s) => sum + parseFloat(s.annualSpend), 0);
      const avgRiskScore = suppliers.reduce((sum, s) => sum + parseFloat(s.riskScore), 0) / totalSuppliers;
      const avgPerformance = suppliers.reduce((sum, s) => sum + parseFloat(s.performanceScore), 0) / totalSuppliers;
      const unreadAlerts = alerts.filter(a => a.isRead === 0).length;

      const segmentCounts = suppliers.reduce((acc, s) => {
        acc[s.segmentType] = (acc[s.segmentType] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      res.json({
        totalSuppliers,
        totalSpend,
        avgRiskScore: Math.round(avgRiskScore * 10) / 10,
        avgPerformance: Math.round(avgPerformance * 100) / 100,
        unreadAlerts,
        segmentCounts,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  // Financial Health Monitoring routes
  app.get("/api/suppliers/:id/financials", async (req, res) => {
    try {
      const financials = await storage.getSupplierFinancials(req.params.id);
      res.json(financials);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch financial data" });
    }
  });

  app.post("/api/suppliers/:id/financials", async (req, res) => {
    try {
      const validatedData = insertSupplierFinancialsSchema.parse({
        ...req.body,
        supplierId: req.params.id
      });
      const financial = await storage.createSupplierFinancials(validatedData);
      res.status(201).json(financial);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid financial data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create financial data" });
    }
  });

  // Performance Analytics routes
  app.get("/api/suppliers/:id/performance", async (req, res) => {
    try {
      const metrics = await storage.getPerformanceMetrics(req.params.id);
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch performance metrics" });
    }
  });

  app.post("/api/suppliers/:id/performance", async (req, res) => {
    try {
      const validatedData = insertPerformanceMetricsSchema.parse({
        ...req.body,
        supplierId: req.params.id
      });
      const metric = await storage.createPerformanceMetrics(validatedData);
      res.status(201).json(metric);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid performance data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create performance metric" });
    }
  });

  // SLA Monitoring routes
  app.get("/api/suppliers/:id/sla", async (req, res) => {
    try {
      const slas = await storage.getSlaMetrics(req.params.id);
      res.json(slas);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch SLA metrics" });
    }
  });

  app.post("/api/suppliers/:id/sla", async (req, res) => {
    try {
      const validatedData = insertSlaMetricsSchema.parse({
        ...req.body,
        supplierId: req.params.id
      });
      const sla = await storage.createSlaMetrics(validatedData);
      res.status(201).json(sla);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid SLA data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create SLA metric" });
    }
  });

  // Cost Analysis routes
  app.get("/api/suppliers/:id/costs", async (req, res) => {
    try {
      const costs = await storage.getCostAnalysis(req.params.id);
      res.json(costs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cost analysis" });
    }
  });

  app.post("/api/suppliers/:id/costs", async (req, res) => {
    try {
      const validatedData = insertCostAnalysisSchema.parse({
        ...req.body,
        supplierId: req.params.id
      });
      const cost = await storage.createCostAnalysis(validatedData);
      res.status(201).json(cost);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid cost data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create cost analysis" });
    }
  });

  // Risk Predictions routes
  app.get("/api/suppliers/:id/risks", async (req, res) => {
    try {
      const risks = await storage.getRiskPredictions(req.params.id);
      res.json(risks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch risk predictions" });
    }
  });

  app.post("/api/suppliers/:id/risks", async (req, res) => {
    try {
      const validatedData = insertRiskPredictionSchema.parse({
        ...req.body,
        supplierId: req.params.id
      });
      const risk = await storage.createRiskPrediction(validatedData);
      res.status(201).json(risk);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid risk data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create risk prediction" });
    }
  });

  // Enhanced Alerts routes
  app.get("/api/enhanced-alerts", async (req, res) => {
    try {
      const alerts = await storage.getEnhancedAlerts();
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch enhanced alerts" });
    }
  });

  app.post("/api/enhanced-alerts", async (req, res) => {
    try {
      const validatedData = insertEnhancedAlertSchema.parse(req.body);
      const alert = await storage.createEnhancedAlert(validatedData);
      res.status(201).json(alert);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid alert data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create enhanced alert" });
    }
  });

  // Advanced Analytics endpoints
  app.get("/api/analytics/financial-health", async (req, res) => {
    try {
      const suppliers = await storage.getSuppliers();
      const financialData = [];
      
      for (const supplier of suppliers) {
        const financials = await storage.getSupplierFinancials(supplier.id);
        const latest = financials.sort((a, b) => 
          new Date(b.lastUpdated!).getTime() - new Date(a.lastUpdated!).getTime()
        )[0];
        
        if (latest) {
          financialData.push({
            supplier: supplier.name,
            supplierId: supplier.id,
            creditRating: latest.creditRating,
            creditScore: latest.creditScore,
            bankruptcyRisk: parseFloat(latest.bankruptcyRisk || "0"),
            financialStability: latest.financialStability,
            segment: supplier.segmentType
          });
        }
      }
      
      res.json({
        totalSuppliers: financialData.length,
        avgCreditScore: financialData.reduce((sum, s) => sum + (s.creditScore || 0), 0) / financialData.length,
        highRiskSuppliers: financialData.filter(s => s.bankruptcyRisk > 10).length,
        stableSuppliers: financialData.filter(s => s.financialStability === "excellent" || s.financialStability === "good").length,
        suppliers: financialData
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch financial health analytics" });
    }
  });

  app.get("/api/analytics/performance-trends", async (req, res) => {
    try {
      const suppliers = await storage.getSuppliers();
      const performanceData = [];
      
      for (const supplier of suppliers) {
        const metrics = await storage.getPerformanceMetrics(supplier.id);
        const slas = await storage.getSlaMetrics(supplier.id);
        
        if (metrics.length > 0) {
          const avgPerformance = metrics.reduce((sum, m) => sum + parseFloat(m.value), 0) / metrics.length;
          const slaAchievement = slas.length > 0 ? 
            slas.reduce((sum, s) => sum + parseFloat(s.achievement), 0) / slas.length : 0;
          
          performanceData.push({
            supplier: supplier.name,
            supplierId: supplier.id,
            avgPerformance,
            slaAchievement,
            improvingMetrics: metrics.filter(m => m.trend === "improving").length,
            decliningMetrics: metrics.filter(m => m.trend === "declining").length,
            segment: supplier.segmentType
          });
        }
      }
      
      res.json({
        totalSuppliers: performanceData.length,
        avgSlaAchievement: performanceData.reduce((sum, s) => sum + s.slaAchievement, 0) / performanceData.length,
        suppliersImproving: performanceData.filter(s => s.improvingMetrics > s.decliningMetrics).length,
        suppliersDeclining: performanceData.filter(s => s.decliningMetrics > s.improvingMetrics).length,
        suppliers: performanceData
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch performance analytics" });
    }
  });

  app.get("/api/analytics/risk-assessment", async (req, res) => {
    try {
      const suppliers = await storage.getSuppliers();
      const riskData = [];
      
      for (const supplier of suppliers) {
        const risks = await storage.getRiskPredictions(supplier.id);
        
        if (risks.length > 0) {
          const highestRisk = risks.reduce((max, r) => 
            parseFloat(r.predictedRiskScore) > parseFloat(max.predictedRiskScore) ? r : max
          );
          
          riskData.push({
            supplier: supplier.name,
            supplierId: supplier.id,
            currentRisk: parseFloat(highestRisk.currentRiskScore),
            predictedRisk: parseFloat(highestRisk.predictedRiskScore),
            confidence: parseFloat(highestRisk.confidence),
            riskType: highestRisk.riskType,
            timeHorizon: highestRisk.timeHorizon,
            segment: supplier.segmentType
          });
        }
      }
      
      res.json({
        totalSuppliers: riskData.length,
        avgCurrentRisk: riskData.reduce((sum, s) => sum + s.currentRisk, 0) / riskData.length,
        avgPredictedRisk: riskData.reduce((sum, s) => sum + s.predictedRisk, 0) / riskData.length,
        highRiskSuppliers: riskData.filter(s => s.predictedRisk > 8).length,
        riskIncreasing: riskData.filter(s => s.predictedRisk > s.currentRisk).length,
        suppliers: riskData
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch risk analytics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
