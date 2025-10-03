import { supabase } from '../lib/supabase';

async function createSampleArticles() {
  // First, get categories to reference them
  const { data: categories } = await supabase.from('categories').select('*');
  
  // Sample articles
  const articles = [
    {
      title: 'Guide to Audio Interfaces',
      content: `Audio interfaces are essential tools in modern music production. They serve as the bridge between your analog audio equipment and your digital workstation.

Key features to consider:
- Number of inputs and outputs
- Preamp quality
- Digital conversion quality
- Connection type (USB, Thunderbolt, etc.)
- Sample rate and bit depth support

When choosing an audio interface, consider your specific needs and future expansion possibilities.`,
      category_id: categories?.find(c => c.name.toLowerCase().includes('interface'))?.id || null,
      published: true
    },
    {
      title: 'Understanding MIDI Controllers',
      content: `MIDI controllers are fundamental tools for music production, allowing you to control virtual instruments and DAW parameters.

Common features:
- Velocity-sensitive keys
- Modulation and pitch bend wheels
- Assignable knobs and faders
- Transport controls
- DAW integration

Whether you're a beginner or professional, having a good MIDI controller can greatly enhance your workflow.`,
      category_id: categories?.find(c => c.name.toLowerCase().includes('midi'))?.id || null,
      published: true
    },
    {
      title: 'Studio Monitors Guide',
      content: `Studio monitors are crucial for accurate sound reproduction in music production environments.

Important aspects:
- Frequency response
- Room acoustics
- Monitor placement
- Active vs passive monitors
- Near-field vs mid-field

Proper monitor setup is essential for achieving accurate mixes that translate well to different playback systems.`,
      category_id: categories?.find(c => c.name.toLowerCase().includes('monitor'))?.id || null,
      published: true
    },
    {
      title: 'Microphone Selection Guide',
      content: `Choosing the right microphone is crucial for capturing high-quality recordings.

Types of microphones:
- Dynamic microphones
- Condenser microphones
- Ribbon microphones

Each type has its strengths and ideal use cases. Understanding these differences helps in making the right choice for your specific needs.`,
      category_id: categories?.find(c => c.name.toLowerCase().includes('mic'))?.id || null,
      published: true
    }
  ];

  // Insert articles
  const { data, error } = await supabase
    .from('articles')
    .insert(articles)
    .select();

  if (error) {
    console.error('Error creating articles:', error);
  } else {
    console.log('Created articles:', data);
  }
}

// Run the function
createSampleArticles()
  .catch(console.error)
  .finally(() => {
    console.log('Script completed');
  });