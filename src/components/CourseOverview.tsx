import React from 'react';
import { 
  CheckCircle, 
  Cpu, 
  Zap, 
  Settings, 
  Smartphone, 
  Award, 
  Video, 
  PackageOpen, 
  Bot,
  MessageCircle,
  Lightbulb,
  ShieldAlert,
  Droplets,
  Music,
  Scale
} from 'lucide-react';

export const CourseOverview: React.FC = () => {
  return (
    <section style={{ width: '100%', padding: '40px 0', overflow: 'hidden', fontFamily: 'var(--font-heading)' }}>
      
      {/* Container wrapper for the brochure look */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        borderRadius: '30px', 
        overflow: 'hidden', 
        boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        
        {/* TOP HERO ROW - 3 COLUMNS */}
        <div style={{ display: 'flex', flexWrap: 'wrap', width: '100%' }}>
          
          {/* COLUMN 1: BLUE (Info & Mascot) */}
          <div style={{ flex: '1 1 300px', background: '#3b82f6', padding: '40px', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 800, lineHeight: 1.1, marginBottom: '24px', textShadow: '2px 2px 0 rgba(0,0,0,0.2)' }}>
              Junior Robotics<br/>Engineer
            </h2>

            <img src="/mascot-waving-hq.png" alt="Edukkit Mascot Waving" style={{ width: '160px', height: '160px', objectFit: 'contain', zIndex: 1, filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.2))', marginBottom: '16px' }} />
            
            {/* Hanging "Hi" sign */}
            <div style={{ position: 'absolute', top: '100px', right: '40px', background: '#fbbf24', color: '#000', padding: '4px 12px', borderRadius: '20px', fontWeight: 800, transform: 'rotate(15deg)', boxShadow: '2px 2px 0 rgba(0,0,0,0.2)' }}>
              Hi
            </div>

            {/* Bubbly list items */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px', marginTop: 'auto' }}>
              <div style={{ background: 'rgba(255,255,255,0.15)', padding: '12px', borderRadius: '30px', border: '2px solid rgba(255,255,255,0.3)' }}>
                <span style={{ fontSize: '24px', fontWeight: 800 }}>20+</span> <span style={{ fontWeight: 600 }}>Sessions</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.15)', padding: '12px', borderRadius: '30px', border: '2px solid rgba(255,255,255,0.3)' }}>
                <span style={{ fontSize: '24px', fontWeight: 800 }}>100%</span> <span style={{ fontWeight: 600 }}>Practical Learning</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.15)', padding: '12px', borderRadius: '30px', border: '2px solid rgba(255,255,255,0.3)' }}>
                <span style={{ fontWeight: 700 }}>Electronics & Coding</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.15)', padding: '12px', borderRadius: '30px', border: '2px solid rgba(255,255,255,0.3)' }}>
                <span style={{ fontWeight: 700 }}>Automation Projects</span>
              </div>
            </div>

            <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '8px', background: '#ef4444', padding: '12px 24px', borderRadius: '30px', fontWeight: 800, boxShadow: '4px 4px 0 rgba(0,0,0,0.2)', transform: 'rotate(-2deg)' }}>
              <Award size={24} /> Certificate Included
            </div>
          </div>

          {/* COLUMN 2: RED (What You Will Learn) */}
          <div style={{ flex: '1 1 300px', background: '#ef4444', padding: '40px', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ background: '#60a5fa', color: '#fff', padding: '10px 24px', borderRadius: '16px', fontSize: '22px', fontWeight: 800, marginBottom: '32px', boxShadow: '0 4px 0 rgba(0,0,0,0.2)', transform: 'rotate(2deg)' }}>
              What You Will Learn!?
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: '#fcd34d', color: '#78350f', padding: '16px', borderRadius: '12px', fontWeight: 800, fontSize: '18px', boxShadow: '4px 4px 0 rgba(0,0,0,0.2)' }}>
                Basics of Electronics<br/>& Circuits
              </div>
              <div style={{ background: '#fdba74', color: '#7c2d12', padding: '16px', borderRadius: '12px', fontWeight: 800, fontSize: '18px', boxShadow: '4px 4px 0 rgba(0,0,0,0.2)' }}>
                Arduino<br/>Programming
              </div>
              <div style={{ background: '#fca5a5', color: '#7f1d1d', padding: '16px', borderRadius: '12px', fontWeight: 800, fontSize: '18px', boxShadow: '4px 4px 0 rgba(0,0,0,0.2)' }}>
                Sensors & Actuators
              </div>
              <div style={{ background: '#ef4444', color: '#fff', border: '3px solid #fff', padding: '16px', borderRadius: '12px', fontWeight: 800, fontSize: '18px', boxShadow: '4px 4px 0 rgba(0,0,0,0.2)' }}>
                AI-Enhanced Coding<br/>Support
              </div>
              <div style={{ background: '#7f1d1d', color: '#fff', padding: '16px', borderRadius: '12px', fontWeight: 800, fontSize: '18px', boxShadow: '4px 4px 0 rgba(0,0,0,0.2)' }}>
                Connections & Wiring
              </div>
            </div>

            {/* Hanging Multimeter Sign */}
            <div style={{ position: 'relative', marginTop: '40px' }}>
              <div style={{ width: '2px', height: '30px', background: '#000', position: 'absolute', top: '-30px', left: '20px', transform: 'rotate(-20deg)' }}></div>
              <div style={{ width: '2px', height: '30px', background: '#000', position: 'absolute', top: '-30px', right: '20px', transform: 'rotate(20deg)' }}></div>
              <div style={{ background: '#fbbf24', color: '#000', padding: '16px 24px', borderRadius: '16px', fontWeight: 800, fontSize: '20px', transform: 'rotate(-4deg)', boxShadow: '4px 4px 0 rgba(0,0,0,0.2)', textAlign: 'center', lineHeight: 1.2 }}>
                Multimeter<br/>Included!!!!
              </div>
            </div>
          </div>

          {/* COLUMN 3: YELLOW (Hands-On Projects) */}
          <div style={{ flex: '1 1 300px', background: '#facc15', padding: '40px', color: '#000', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
            
            <img src="/cute_robot.png" alt="Cute White Robot" style={{ position: 'absolute', bottom: '20px', right: '20px', width: '120px', height: '120px', objectFit: 'contain', zIndex: 1, filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.2))' }} />

            <div style={{ position: 'relative', marginBottom: '40px', zIndex: 2 }}>
              {/* Brush stroke background simulation */}
              <div style={{ position: 'absolute', inset: '-10px -20px', background: '#ef4444', borderRadius: '30px 10px 40px 15px', transform: 'rotate(-2deg)' }}></div>
              <h3 style={{ position: 'relative', color: '#fff', fontSize: '26px', fontWeight: 800 }}>
                Hands-On Projects
              </h3>
            </div>

            {/* Hanging blue sign */}
            <div style={{ background: '#3b82f6', color: '#fff', padding: '12px 20px', borderRadius: '12px', fontWeight: 800, fontSize: '16px', transform: 'rotate(5deg)', marginBottom: '32px', boxShadow: '4px 4px 0 rgba(0,0,0,0.2)', textAlign: 'center', lineHeight: 1.2 }}>
              Practical<br/>Documents<br/>included
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { color: '#fca5a5', name: 'Automatic Washing Tap' },
                { color: '#fdba74', name: 'Warning Light' },
                { color: '#fde047', name: 'Digital Piano' },
                { color: '#86efac', name: 'Fire Alarm' },
                { color: '#93c5fd', name: 'Blinking Light' }
              ].map((proj, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '24px', height: '24px', background: proj.color, borderRadius: '4px', border: '2px solid rgba(0,0,0,0.1)' }}></div>
                  <span style={{ fontSize: '18px', fontWeight: 800, color: '#fff', textShadow: '1px 1px 0 rgba(0,0,0,0.4)' }}>{proj.name}</span>
                  <div style={{ flex: 1, height: '4px', background: proj.color, borderRadius: '2px', opacity: 0.8 }}></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM ROW - 3 COLUMNS */}
        <div style={{ display: 'flex', flexWrap: 'wrap', width: '100%' }}>
          
          {/* COLUMN 1: BLUE (More Projects) */}
          <div style={{ flex: '1 1 300px', background: '#60a5fa', padding: '40px', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={{ position: 'relative', marginBottom: '32px' }}>
              <div style={{ position: 'absolute', inset: '-10px -20px', background: '#ef4444', borderRadius: '30px 10px 40px 15px', transform: 'rotate(-2deg)' }}></div>
              <h3 style={{ position: 'relative', color: '#fff', fontSize: '24px', fontWeight: 800 }}>Hands-On Projects</h3>
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { color: '#fb923c', name: 'Tinker cad Based Projects' },
                { color: '#fbbf24', name: 'Automatic Garden' },
                { color: '#fde047', name: 'Volt, Current Testing' },
                { color: '#86efac', name: 'Digital Scale' },
                { color: '#93c5fd', name: 'Automatic Gate' },
                { color: '#f87171', name: 'AI Assisted Coding' },
                { color: '#c084fc', name: 'Usages of a Multimeter' },
                { color: '#fde047', name: 'Serial Monitor Projects' },
                { color: '#86efac', name: 'Automatic Emergency Light' },
                { color: '#93c5fd', name: 'Bread Board Wiring' }
              ].map((proj, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '20px', height: '20px', background: proj.color, borderRadius: '4px', border: '2px solid rgba(0,0,0,0.1)' }}></div>
                  <span style={{ fontSize: '16px', fontWeight: 800, color: '#fff', textShadow: '1px 1px 0 rgba(0,0,0,0.2)' }}>{proj.name}</span>
                  <div style={{ flex: 1, height: '3px', background: proj.color, borderRadius: '2px', opacity: 0.8 }}></div>
                </div>
              ))}
            </div>
          </div>

          {/* COLUMN 2: RED/ORANGE (Course Includes) */}
          <div style={{ flex: '1 1 300px', background: '#ef4444', padding: '40px', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
            
            <img src="/mascot-arduino-hq.png" alt="Edukkit Mascot with Arduino" style={{ position: 'absolute', top: '10px', right: '-20px', width: '140px', height: '140px', objectFit: 'contain', zIndex: 10, filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.2))' }} />

            <div style={{ background: '#38bdf8', color: '#fff', padding: '10px 24px', borderRadius: '20px', fontSize: '22px', fontWeight: 800, marginBottom: '32px', boxShadow: '4px 4px 0 rgba(0,0,0,0.2)', position: 'relative', zIndex: 2 }}>
              This Course includes:
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ background: '#fbbf24', padding: '24px', borderRadius: '20px', border: '4px solid #f59e0b', color: '#78350f', position: 'relative' }}>
                <h4 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '12px' }}>Practical Kit</h4>
                <ul style={{ paddingLeft: '20px', fontWeight: 600, fontSize: '15px', lineHeight: 1.4 }}>
                  <li>Arduino Uno (Original/High-quality compatible board)</li>
                  <li>Digital Multimeter</li>
                  <li>High-quality Breadboard</li>
                  <li>Jumper wires, sensors & essential electronic components</li>
                </ul>
              </div>

              <div style={{ background: '#fbbf24', padding: '24px', borderRadius: '20px', border: '4px solid #f59e0b', color: '#78350f' }}>
                <h4 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '12px' }}>Online Video Classes</h4>
                <ul style={{ paddingLeft: '20px', fontWeight: 600, fontSize: '15px', lineHeight: 1.4 }}>
                  <li>Step-by-step lessons</li>
                  <li>Clear demonstrations for each of the 16 projects</li>
                  <li>Learn anytime, anywhere</li>
                </ul>
              </div>

              <div style={{ background: '#fbbf24', padding: '24px', borderRadius: '20px', border: '4px solid #f59e0b', color: '#78350f' }}>
                <h4 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '12px' }}>Mobile App Support</h4>
                <ul style={{ paddingLeft: '20px', fontWeight: 600, fontSize: '15px', lineHeight: 1.4 }}>
                  <li>Access all lessons on the go</li>
                  <li>View circuit diagrams, notes & code</li>
                  <li>Track progress and get updates</li>
                </ul>
              </div>
            </div>
          </div>

          {/* COLUMN 3: YELLOW (Who is Edukkit & CTA) */}
          <div style={{ flex: '1 1 300px', background: '#facc15', padding: '40px', color: '#78350f', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ fontSize: '28px', fontWeight: 800, color: '#fff', textShadow: '2px 2px 0 rgba(0,0,0,0.2)', marginBottom: '24px' }}>
              Who is edukkit!?
            </h3>
            
            <p style={{ fontWeight: 600, fontSize: '15px', marginBottom: '16px', lineHeight: 1.5 }}>
              • Edukkit is more than just a learning platform - it's your gateway to the future of education. We blend technology, creativity, and innovation to empower students with knowledge and real-world skills.
            </p>

            <div style={{ background: '#fef08a', padding: '16px', borderRadius: '16px', border: '2px dashed #ca8a04', marginBottom: '32px' }}>
              <p style={{ fontWeight: 700, fontSize: '13px', fontStyle: 'italic', lineHeight: 1.5 }}>
                • "edukkit വെറുമൊരു പഠന വേദിയല്ല. വിദ്യാഭ്യാസത്തിന്റെ ഭാവിയിലേക്കുള്ള നിങ്ങളുടെ കവാടമാണിത്. Technology, Creativity, Innovation എന്നിവ സംയോജിപ്പിച്ച് വിദ്യാർത്ഥികളെ അറിവും നൈപുണ്യവും ഉള്ളവരായി ഞങ്ങൾ ശാക്തീകരിക്കുന്നു"
              </p>
            </div>

            {/* JOIN NOW BOX */}
            <div style={{ background: '#78350f', width: '100%', padding: '20px', borderRadius: '20px', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '32px', boxShadow: '4px 4px 0 rgba(0,0,0,0.3)', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform='scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform='scale(1)'}>
              <div style={{ background: '#3b82f6', padding: '12px', borderRadius: '50%' }}>
                <MessageCircle size={32} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: '20px', fontWeight: 800 }}>Join now</div>
                <div style={{ fontSize: '24px', fontWeight: 800, color: '#4ade80' }}>9846250056</div>
              </div>
            </div>

            {/* PRICE TAG */}
            <div style={{ background: '#ef4444', color: '#fff', padding: '30px', borderRadius: '50% 50% 50% 10%', transform: 'rotate(-10deg)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '180px', height: '180px', boxShadow: '8px 8px 0 rgba(0,0,0,0.2)' }}>
              <div style={{ fontSize: '24px', fontWeight: 800, textDecoration: 'line-through', opacity: 0.8 }}>₹ 4,000</div>
              <div style={{ fontSize: '36px', fontWeight: 800 }}>₹ 3,700</div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
