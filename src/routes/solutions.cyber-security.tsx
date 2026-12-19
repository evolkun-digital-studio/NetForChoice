import { createFileRoute } from "@tanstack/react-router";
import {
  AppWindow,
  Network,
  Cloud,
  Radar,
  MonitorCheck,
  GraduationCap,
  ClipboardCheck,
  ScanSearch,
  Fingerprint,
} from "lucide-react";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { FloatingWidgets } from "@/components/sections/FloatingWidgets";
import {
  EnterpriseHero,
  Stats,
  Features,
  Options,
  Process,
  DetailList,
  Why,
  Certifications,
  Comparison,
  Reviews,
  Questions,
  Closing,
} from "@/components/sections/enterprise/EnterpriseSections";
import { SecurityLayers } from "@/components/sections/enterprise/SecurityLayers";
import { cyberSecurity as page } from "@/components/sections/enterprise/cyber-security";
import { enterpriseHead } from "@/components/sections/enterprise/enterprise-head";

export const Route = createFileRoute("/solutions/cyber-security")({
  head: () => enterpriseHead(page),
  component: CyberSecurity,
});

function CyberSecurity() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main className="enterprise-page">
        <EnterpriseHero hero={page.hero}>
          <SecurityLayers />
        </EnterpriseHero>
        <Stats items={page.stats} />
        <Features
          data={page.services}
          icons={[AppWindow, Network, Cloud, Radar, MonitorCheck, GraduationCap]}
        />
        <Options data={page.options} />
        <Process data={page.processSteps} />
        <DetailList data={page.threats} />
        <Why data={page.why} />
        <Certifications data={page.certs} />
        <DetailList data={page.checklist} checks />
        <Comparison data={page.comparison} />
        <DetailList data={page.industries} />
        <Reviews data={page.reviews} />
        <Questions data={page.faq} />
        <Features data={page.related} icons={[ClipboardCheck, ScanSearch, Fingerprint]} />
        <Closing data={page.closing} actions={page.hero.actions} />
      </main>
      <Footer />
      <FloatingWidgets />
    </MotionConfig>
  );
}
