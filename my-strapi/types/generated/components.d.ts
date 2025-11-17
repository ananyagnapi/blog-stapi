import type { Schema, Struct } from '@strapi/strapi';

export interface AboutAboutSection extends Struct.ComponentSchema {
  collectionName: 'components_about_about_sections';
  info: {
    displayName: 'about-section';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    images: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    title: Schema.Attribute.String;
  };
}

export interface AppLogoAppLogo extends Struct.ComponentSchema {
  collectionName: 'components_app_logo_app_logos';
  info: {
    displayName: 'app-logo';
  };
  attributes: {
    bg: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface HowWeWorkHowWeWork extends Struct.ComponentSchema {
  collectionName: 'components_how_we_work_how_we_works';
  info: {
    displayName: 'How We Work';
  };
  attributes: {
    description: Schema.Attribute.Text;
    order: Schema.Attribute.Integer;
    title: Schema.Attribute.String;
  };
}

export interface NavBarNavbar extends Struct.ComponentSchema {
  collectionName: 'components_nav_bar_navbars';
  info: {
    displayName: 'Navbar';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface SpecializeSpecializeSection extends Struct.ComponentSchema {
  collectionName: 'components_specialize_specialize_sections';
  info: {
    displayName: 'specialize-section';
  };
  attributes: {
    bg: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios', true>;
    description: Schema.Attribute.Blocks;
    title: Schema.Attribute.String;
  };
}

export interface WhatweprovideWhatWeProvideSection
  extends Struct.ComponentSchema {
  collectionName: 'components_whatweprovide_what_we_provide_sections';
  info: {
    displayName: 'what-we-provide-section';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    logo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.about-section': AboutAboutSection;
      'app-logo.app-logo': AppLogoAppLogo;
      'how-we-work.how-we-work': HowWeWorkHowWeWork;
      'nav-bar.navbar': NavBarNavbar;
      'specialize.specialize-section': SpecializeSpecializeSection;
      'whatweprovide.what-we-provide-section': WhatweprovideWhatWeProvideSection;
    }
  }
}
