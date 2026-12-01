import Row from "../../../../shared/components/layout/Row";
import Image from "../../../../shared/components/ui/Image";
import Bold from "../../../../shared/components/typography/Bold";

import Heading from "../../../../shared/components/typography/Heading";
import SmallText from "../../../../shared/components/typography/SmallText";
import Button from "../../../../shared/components/ui/Button";
import {
  SlicedPhotos,
  StyledDonateSection,
  StyledOrganization,
} from "./donateSection.styles";
import Card from "../../../../shared/components/layout/Card";
import { useRef } from "react";
import ExternalLink from "../../../../shared/components/routing/ExternalLink";
import styled from "styled-components";
import FCPRLogo from "../../../../assets/images/content/FundacionComunitaria.webp";
import CSPRLogo from "../../../../assets/images/content/ComedoresSociales.webp";
import PRxPRLogo from "../../../../assets/images/content/PRxPR.webp";
import PRBlackout from "../../../../assets/images/content/PRBlackout.webp";
import PRParadise from "../../../../assets/images/content/PuertoRicanParadise.webp";

const organizations = [
  {
    id: "fcpr",
    name: "Fundación de Puerto Rico",
    logo: FCPRLogo,
    website: "https://www.fcpr.org/",
    donate: "https://www.fcpr.org/donations/donate-now/",
    learnMore:
      "https://www.obama.org/programs/my-brothers-keeper-alliance/about/communities-were-serving/puerto-rico-community-foundation/",
    description:
      "Since 1985, this foundation has been dedicated to fostering community development across the island. Working with individuals, corporations, and nonprofits, they support initiatives in housing, economic growth,education, food and water access, and renewable energy.",
  },
  {
    id: "cspr",
    name: "Comedores Sociales de Puerto Rico",
    logo: CSPRLogo,
    website: "https://www.comedoressocialespr.org/",
    donate:
      "https://www.gofundme.com/charity/comedores-sociales-de-puerto-rico-inc/donate",
    learnMore: "https://comedoressocialesdepuertorico.pro/",
    description:
      "This organization fights hunger and food insecurity by taking a community-first approach. Through mutual aid centers and community kitchens, they empower neighborhoods to feed themselves and build resilience from the ground up.",
  },
  {
    id: "prxpr",
    name: "PRxPR",
    logo: PRxPRLogo,
    website: "https://www.prxpr.org/",
    donate: "https://fundly.com/prxpr",
    learnMore: "https://www.prxpr.org/funds-at-work/",
    description:
      "Founded by Puerto Ricans in the diaspora after Hurricanes María and Irma, PRxPR ensures that 100% of donations go directly to affected communities. Their focus is on food and agriculture, clean water, and renewable energy projects that create long-term sustainability.",
  },
];

const Introduction = function ({ theme }) {
  return (
    <>
      <Card
        $cardColor={theme.cardBackground}
        $cardShadow="insetLG"
        $gap="var(--gap-md)"
      >
        <Row>
          While most people imagine Puerto Rico to be an island where there’s
          never a bad day to stretch on the beach, take a sip of coquito, and
          relax to the sound of coquis…
        </Row>

        <CoquiSlicedPhotos>
          <SlicedPhotos>
            <Image src={PRParadise} alt="A beach on Puerto Rico" />
            <Image src={PRBlackout} alt="A blackout in Puerto Rico" />
          </SlicedPhotos>
        </CoquiSlicedPhotos>

        <Row>
          …Many communities are still living with the long-lasting effects of
          Hurricane María and the relentless storms that have followed. Frequent
          blackouts, abandoned homes, and rising costs of living continue to
          challenge the resilience of Puerto Ricans.
        </Row>
        <Row>
          <Bold>
            The island may have the world’s admiration, but it also needs the
            world’s support.
          </Bold>
        </Row>

        <Row>
          Here are some organizations making a direct impact, where your
          donation can truly help:
        </Row>
      </Card>
    </>
  );
};

const CoquiSlicedPhotos = function ({ children }) {
  const audioRef = useRef(new Audio("src/assets/audios/Coqui.mp3"));

  const handleMouseEnter = () => {
    audioRef.current.loop = true;
    audioRef.current.play();
  };

  const handleMouseLeave = () => audioRef.current.pause();
  audioRef.current.currentTime = 0;

  return (
    <SlicedPhotos
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </SlicedPhotos>
  );
};

const ButtonsRow = styled(Row)`
  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

export default function DonateSection({ theme }) {
  return (
    <StyledDonateSection>
      <Introduction theme={theme} />
      <Row $gap="var(--gap-2xl)">
        {organizations.map((organization) => (
          <Card
            $cardColor={theme.cardBackground}
            $cardShadow="insetLG"
            $gap="var(--gap-sm)"
            key={organization.id}
          >
            <StyledOrganization>
              <ExternalLink href={organization.website}>
                <Image
                  src={organization.logo}
                  alt={organization.name}
                  $width="9rem"
                />
              </ExternalLink>
              <Row>
                <Row $gap="var(--gap-sm)">
                  <ExternalLink href={organization.website}>
                    <Heading as="h6" $color="var(--color-brown-400)">
                      {organization.name}
                    </Heading>
                  </ExternalLink>
                  <SmallText>{organization.description}</SmallText>
                </Row>
                <ButtonsRow $direction="horizontal" $gap="var(--gap-md)">
                  <Button $size="medium" $variation="primary">
                    <ExternalLink href={organization.donate}>
                      Donate Now
                    </ExternalLink>
                  </Button>

                  <Button $size="medium" $variation="treeLeaf">
                    <ExternalLink href={organization.learnMore}>
                      Learn More
                    </ExternalLink>
                  </Button>
                </ButtonsRow>
              </Row>
            </StyledOrganization>
          </Card>
        ))}
      </Row>
    </StyledDonateSection>
  );
}
