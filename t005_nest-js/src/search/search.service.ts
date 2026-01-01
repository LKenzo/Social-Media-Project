import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class SearchService {
  constructor(private prisma: PrismaService) {}

  private levenshtein(a: string, b: string) {
    const stringA = a.toLowerCase() 
    const stringB = b.toLowerCase() //<-- string tujuanKu

    if(stringA == stringB) {
      return 1.0
    }

    if(!stringA.length || !stringB.length) {
      return 0.0
    }

    const matrix = Array(stringB.length + 1).fill(null).map(() =>
      Array(stringA.length + 1).fill(null)
    ) 

    //init
    for(let i = 0; i <= stringA.length; i++) {
      matrix[0][i] = i
    }
    for(let i = 0; i <= stringB.length; i++) {
      matrix[i][0] = i
    }
    for(let i = 1; i <= stringB.length; i++) {
      for(let j = 1; j <= stringA.length; j++) {
        const isEqual = stringA[j - 1] === stringB[i - 1] ? 0 : 1
        matrix[i][j] = Math.min(
          matrix[i][j-1] + 1,
          matrix[i-1][j] + 1,
          matrix[i-1][j-1] + isEqual
        )
      }
    }

    const dist = matrix[stringB.length][stringA.length]
    const max = Math.max(stringA.length, stringB.length)
    const percentage = ((max-dist)/max)

    return percentage
  }

  async searchContent(target: string , userID: number) {
    const contents = await this.prisma.content.findMany({
      include: {
        Creator: {
          select : {
            Username: true,
            ProfilePicture: true
          }
        },
        Files: true
      }
    })

    const n = 0.6

    const searchResult : typeof contents = []
    const discoverMore : typeof contents= []

   for(const content of contents) {
      const titleResult = this.levenshtein(target, content.Title || "")
      const descResult = this.levenshtein(target, content.Description || "")
      const creatorResult = this.levenshtein(target, content.Creator.Username)

      if(titleResult > n || descResult > n || creatorResult > n) {
        searchResult.push(content)
      }
      else {
        discoverMore.push(content)
      }
    }

    const mapToDto = (items: typeof contents) => items.map(content => {
        let finalMedia = "";
        
        const thumbnail = content.Files.find(e => e.FileType === 'thumbnail');
        
        if (thumbnail) {
            finalMedia = thumbnail.FilePath; 
        } else if (content.Files.length > 0) {
            finalMedia = content.Files[0].FilePath; 
        }

        return {
            ContentID: content.ContentID,
            Title: content.Title,
            Description: content.Description,
            PostType: content.PostType,
            MediaURL: finalMedia, 
            CreatorName: content.Creator.Username,
            CreatorProfile: content.Creator.ProfilePicture,
            TotalLikes: content.Likes
        };
    });

    return {
      search: mapToDto(searchResult),
      discover: mapToDto(discoverMore)
    }

  }
}
