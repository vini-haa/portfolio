import { ImageResponse } from 'next/og';
import { getProjectBySlug } from '@/lib/supabase/helpers';

export const runtime = 'edge';
export const alt = 'Project';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0c0c0e',
            color: '#e8e8ed',
            fontSize: '48px',
            fontFamily: 'monospace',
          }}
        >
          Vinicius Andrade
        </div>
      ),
      { ...size }
    );
  }

  const title =
    params.locale === 'pt' ? project.title_pt : project.title_en;
  const result =
    params.locale === 'pt' ? project.result_pt : project.result_en;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0c0c0e',
          padding: '60px',
        }}
      >
        {/* Top */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '18px',
              color: '#6b7280',
              fontFamily: 'monospace',
            }}
          >
            viniandrade.dev/projects
          </div>
          <div
            style={{
              fontSize: '52px',
              fontWeight: 700,
              color: '#e8e8ed',
              fontFamily: 'monospace',
              letterSpacing: '-1px',
              lineHeight: 1.1,
            }}
          >
            {title}
          </div>

          {/* Stack */}
          {project.stack && project.stack.length > 0 && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {project.stack.slice(0, 6).map((tech) => (
                <div
                  key={tech}
                  style={{
                    fontSize: '16px',
                    color: '#6b7280',
                    backgroundColor: '#1a1a1c',
                    padding: '6px 14px',
                    borderRadius: '8px',
                    border: '1px solid #1f1f23',
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          {result && (
            <div
              style={{
                fontSize: '20px',
                color: '#2dd4bf',
                maxWidth: '700px',
              }}
            >
              {result}
            </div>
          )}
          <div
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#e8e8ed',
              fontFamily: 'monospace',
            }}
          >
            va<span style={{ color: '#2dd4bf' }}>.</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
