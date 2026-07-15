import aboutTeam from "@/assets/about-team.jpg";
import aboutBrain from "@/assets/about-brain.jpg";

export const AboutSection = () => {
  return (
    <section className="py-16 md:py-24 bg-medical-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About BrainSA</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-medical-teal to-medical-cyan mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-slide-in-left">
            <p className="text-lg text-muted-foreground leading-relaxed">
              BrainSA offers a unique, brain-centred and research-based approach for the diagnosis and
              treatment of mental health conditions. Our individualized treatment plans are developed using
              a combination of neuropsychological assessments and state-of-the-art non-invasive neuroimaging
              technology to provide precise diagnoses by identifying affected brain regions and atrophy in
              the brain with scientific accuracy.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our diverse team of health professionals is dedicated to delivering personalized treatment and
              therapy tailored to each individual's needs. At BrainSA, we prioritize holistic care and
              strive to empower our patients on their journey to mental wellness.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 animate-slide-in-right">
            <img
              src={aboutBrain}
              alt="Advanced brain scan"
              className="rounded-lg shadow-[var(--shadow-medical)] hover:shadow-[var(--shadow-hover)] transition-shadow duration-300 w-full h-64 object-cover animate-scale-in"
            />
            <img
              src={aboutTeam}
              alt="Professional clinical team"
              className="rounded-lg shadow-[var(--shadow-medical)] hover:shadow-[var(--shadow-hover)] transition-shadow duration-300 w-full h-64 object-cover mt-8 animate-scale-in stagger-2"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
