import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faFax,
  faEnvelope,
  faUniversalAccess,
  faFileAlt,
  faExclamationTriangle,
  faLandmark,
  faPen,
  faBalanceScale,
  faShieldAlt,
  faUserShield,
} from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  return (
    <footer className="mt-auto w-full">
      {/* Footer content */}
      <div className="relative border-t border-gray-200 bg-white px-8 pt-10 pb-24 md:px-16 md:pb-32">
        {/* Decorative bars – top-left, hanging down into the footer */}
        <div className="absolute left-0 top-0 flex items-start gap-0">
          <div className="h-10 w-10 bg-[#E87817]" />
          <div className="h-14 w-10 bg-primary" />
        </div>

        {/* Logo – bottom-right */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/muehlheim-logo.svg"
          alt="Mühlheim am Main Logo"
          className="absolute bottom-6 right-8 h-20 w-auto md:right-16"
        />

        <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 md:flex-row md:items-start md:justify-evenly">
          {/* Anschrift & Kontaktdaten */}
          <div>
            <h3 className="mb-4 text-base font-semibold text-foreground">
              Anschrift &amp; Kontaktdaten
            </h3>
            <address className="not-italic text-sm leading-relaxed text-foreground/80">
              <p className="font-medium">Willy-Brandt-Halle (WBH)</p>
              <p>Mühlheimer Bürgerhaus GmbH</p>
              <p>Dietesheimer Straße 90</p>
              <p className="mb-4">D-63165 Mühlheim</p>
            </address>
            <ul className="space-y-1.5 text-sm text-foreground/80">
              <li className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="w-4 text-foreground/50"
                />
                06108 91 11 50
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faFax}
                  className="w-4 text-foreground/50"
                />
                06108 91 11 55
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="w-4 text-foreground/50"
                />
                <a
                  href="mailto:kontakt@wbh-muehlheim.de"
                  className="transition-all duration-200 hover:translate-x-1 hover:underline"
                >
                  kontakt@wbh-muehlheim.de
                </a>
              </li>
            </ul>
          </div>

          {/* Informationen */}
          <div>
            <h3 className="mb-4 text-base font-semibold text-foreground">
              Informationen
            </h3>
            <ul className="space-y-3 text-sm text-foreground/80">
              <li>
                <a href="#" className="flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:underline">
                  <FontAwesomeIcon
                    icon={faLandmark}
                    className="w-4 text-foreground/50"
                  />
                  Bankverbindung &amp; SEPA
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:underline">
                  <FontAwesomeIcon
                    icon={faPen}
                    className="w-4 text-foreground/50"
                  />
                  Kontaktformular
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:underline">
                  <FontAwesomeIcon
                    icon={faBalanceScale}
                    className="w-4 text-foreground/50"
                  />
                  Impressum
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:underline">
                  <FontAwesomeIcon
                    icon={faShieldAlt}
                    className="w-4 text-foreground/50"
                  />
                  Datenschutz
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:underline">
                  <FontAwesomeIcon
                    icon={faUserShield}
                    className="w-4 text-foreground/50"
                  />
                  Hinweisgeberschutz
                </a>
              </li>
            </ul>
          </div>

          {/* Barrierefreiheit */}
          <div>
            <h3 className="mb-4 text-base font-semibold text-foreground">
              Barrierefreiheit
            </h3>
            <ul className="space-y-3 text-sm text-foreground/80">
              <li>
                <a href="#" className="flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:underline">
                  <FontAwesomeIcon
                    icon={faUniversalAccess}
                    className="w-4 text-foreground/50"
                  />
                  Leichte Sprache
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:underline">
                  <FontAwesomeIcon
                    icon={faFileAlt}
                    className="w-4 text-foreground/50"
                  />
                  Erklärung zur Barrierefreiheit
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:underline">
                  <FontAwesomeIcon
                    icon={faExclamationTriangle}
                    className="w-4 text-foreground/50"
                  />
                  Barriere melden
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
