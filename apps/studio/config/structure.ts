import {structureTool} from 'sanity/structure'
import {DocumentsIcon, HomeIcon, CaseIcon, ThListIcon, UsersIcon} from '@sanity/icons'

const singletonTypes = new Set(['homePage'])
const serviceTypes = new Set(['services'])
const teamTypes = new Set(['teamMember'])

export const structure = structureTool({
  structure: (S) =>
    S.list()
      .title('Content')
      .items([
        S.listItem()
          .title('Pages')
          .icon(DocumentsIcon)
          .child(
            S.list()
              .title('Pages')
              .items([
                S.listItem()
                  .title('Home Page')
                  .icon(HomeIcon)
                  .child(S.document().schemaType('homePage').documentId('homePage')),
              ]),
          ),

        S.divider(),

        S.documentTypeListItem('clinicInfo').title('Clinic Info'),

        S.divider(),
        S.listItem()
          .title('Service')
          .icon(CaseIcon)
          .child(
            S.list()
              .title('Service')
              .items([S.documentTypeListItem('service').title('Service').icon(ThListIcon)]),
          ),

        S.divider(),

        S.listItem()
          .title('Team Members')
          .icon(UsersIcon)
          .child(
            S.list()
              .title('Team')
              .items([S.documentTypeListItem('teamMember').title('Team Members').icon(UsersIcon)]),
          ),
      ]),
})

export {singletonTypes, serviceTypes, teamTypes}
