import TodayOutlinedIcon from '@mui/icons-material/TodayOutlined';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import BoltIcon from '@mui/icons-material/Bolt';
import WorkspacesIcon from '@mui/icons-material/Workspaces';
import FlagIcon from '@mui/icons-material/Flag';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import CottageOutlinedIcon from '@mui/icons-material/CottageOutlined';
import StarBorderOutlinedIcon from '@mui/icons-material/StarBorderOutlined';
import HourglassEmptyOutlinedIcon from '@mui/icons-material/HourglassEmptyOutlined';

/**
 * Visual mapping for identity coachings. Column width is chosen per area
 * by coachingGridSpan, so a card keeps the bento rhythm after the list splits.
 */
const COACHING_PROFILE_PRESENTATION = {
  desiredWork: {
    titleKey: 'careerIdentity.aiCoachings.cards.desiredWork',
    Icon: TodayOutlinedIcon,
    accent: 'var(--profile-accent-desired-work)',
  },
  workEnjoyMost: {
    titleKey: 'careerIdentity.aiCoachings.cards.workEnjoyMost',
    Icon: DirectionsRunIcon,
    accent: 'var(--profile-accent-activity)',
  },
  topicsIndustriesInterest: {
    titleKey: 'careerIdentity.aiCoachings.cards.topicsIndustriesInterest',
    Icon: LightbulbIcon,
    accent: 'var(--profile-accent-interest)',
  },
  naturallyGoodAt: {
    titleKey: 'careerIdentity.aiCoachings.cards.naturallyGoodAt',
    Icon: BoltIcon,
    accent: 'var(--profile-accent-strength)',
  },
  workEnvironmentFit: {
    titleKey: 'careerIdentity.aiCoachings.cards.workEnvironmentFit',
    Icon: WorkspacesIcon,
    accent: 'var(--profile-accent-environment)',
  },
  workingLifeAchievement: {
    titleKey: 'careerIdentity.aiCoachings.cards.workingLifeAchievement',
    Icon: FlagIcon,
    accent: 'var(--profile-accent-goal)',
  },
  myValues: {
    titleKey: 'careerIdentity.aiCoachings.cards.myValues',
    Icon: FavoriteBorderIcon,
    accent: 'var(--profile-accent-values)',
  },
  howYouLearn: {
    titleKey: 'careerIdentity.aiCoachings.cards.howYouLearn',
    Icon: MenuBookOutlinedIcon,
    accent: 'var(--profile-accent-learning)',
  },
  everydayInTenYears: {
    titleKey: 'careerIdentity.aiCoachings.cards.everydayInTenYears',
    Icon: CottageOutlinedIcon,
    accent: 'var(--profile-accent-future-life)',
  },
  yourRoleModels: {
    titleKey: 'careerIdentity.aiCoachings.cards.yourRoleModels',
    Icon: StarBorderOutlinedIcon,
    accent: 'var(--profile-accent-role-models)',
  },
  whatSlowsYouDown: {
    titleKey: 'careerIdentity.aiCoachings.cards.whatSlowsYouDown',
    Icon: HourglassEmptyOutlinedIcon,
    accent: 'var(--profile-accent-slowdown)',
  },
};

const FALLBACK_PRESENTATION = {
  titleKey: null,
  Icon: FlagIcon,
  accent: 'var(--profile-accent-activity)',
};

export function presentationForCoaching(id) {
  return COACHING_PROFILE_PRESENTATION[id] || FALLBACK_PRESENTATION;
}
