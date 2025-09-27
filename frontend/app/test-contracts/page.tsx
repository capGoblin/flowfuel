"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import * as fcl from "@onflow/fcl";

export default function TestContractsPage() {
  const [testResults, setTestResults] = useState<{
    campaignManager: string | null;
    milestoneNFT: string | null;
    counter: string | null;
    error: string | null;
  }>({
    campaignManager: null,
    milestoneNFT: null,
    counter: null,
    error: null,
  });

  const testContracts = async () => {
    setTestResults({ campaignManager: null, milestoneNFT: null, counter: null, error: null });

    try {
      // Test CampaignManager
      const campaignScript = `
        import CampaignManager from 0xCampaignManager
        access(all) fun main(): UInt64 {
            return CampaignManager.totalCampaigns
        }
      `;

      // Test Counter
      const counterScript = `
        import Counter from 0xCounter
        access(all) fun main(): Int {
            return Counter.getCount()
        }
      `;

      // Test MilestoneNFT
      const nftScript = `
        import MilestoneNFT from 0xMilestoneNFT
        access(all) fun main(): UInt64 {
            return MilestoneNFT.totalSupply
        }
      `;

      console.log("Testing contracts...");
      console.log("FCL Config:", fcl.config);

      const [campaignResult, counterResult, nftResult] = await Promise.all([
        fcl.query({ cadence: campaignScript }).catch(e => ({ error: e.message })),
        fcl.query({ cadence: counterScript }).catch(e => ({ error: e.message })),
        fcl.query({ cadence: nftScript }).catch(e => ({ error: e.message }))
      ]);

      setTestResults({
        campaignManager: campaignResult.error ? `Error: ${campaignResult.error}` : `Total campaigns: ${campaignResult}`,
        counter: counterResult.error ? `Error: ${counterResult.error}` : `Counter value: ${counterResult}`,
        milestoneNFT: nftResult.error ? `Error: ${nftResult.error}` : `Total NFTs: ${nftResult}`,
        error: null,
      });

    } catch (error) {
      setTestResults({
        campaignManager: null,
        milestoneNFT: null,
        counter: null,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Contract Integration Test
          </h1>
          <p className="text-gray-300">
            Test if the frontend can successfully interact with deployed contracts
          </p>
        </div>

        <Card className="bg-gray-900/50 border-gray-700/50 backdrop-blur-sm mb-6">
          <CardHeader>
            <CardTitle className="text-white">Contract Addresses</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">CampaignManager:</span>
              <Badge variant="outline" className="font-mono">
                0xcc3f81c625b55c77
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">MilestoneNFT:</span>
              <Badge variant="outline" className="font-mono">
                0xcc3f81c625b55c77
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Counter:</span>
              <Badge variant="outline" className="font-mono">
                0xcc3f81c625b55c77
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-700/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Test Results</CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={testContracts} className="mb-6 w-full">
              Test Contracts
            </Button>

            {testResults.error && (
              <div className="mb-4 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
                <p className="text-red-400 font-medium">Error:</p>
                <p className="text-red-300 text-sm">{testResults.error}</p>
              </div>
            )}

            <div className="space-y-4">
              {testResults.campaignManager && (
                <div className="p-4 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                  <p className="text-blue-400 font-medium">CampaignManager:</p>
                  <p className="text-blue-300 text-sm">{testResults.campaignManager}</p>
                </div>
              )}

              {testResults.counter && (
                <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
                  <p className="text-green-400 font-medium">Counter:</p>
                  <p className="text-green-300 text-sm">{testResults.counter}</p>
                </div>
              )}

              {testResults.milestoneNFT && (
                <div className="p-4 bg-purple-500/20 border border-purple-500/30 rounded-lg">
                  <p className="text-purple-400 font-medium">MilestoneNFT:</p>
                  <p className="text-purple-300 text-sm">{testResults.milestoneNFT}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
