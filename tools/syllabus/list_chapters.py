#!/usr/bin/env python3
"""Read-only: lists one class's KL-SCERT subjects, chapters and how many lessons/questions each chapter has.
  bash run_db.sh list_chapters.py 4
"""
import sys
from build_syllabus import connect

GRADE = int(sys.argv[1])
cur = connect().cursor()
cur.execute("""SELECT s.MediumLanguage AS M, s.Code, s.Name, h.Sequence AS Seq, h.Title,
                      (SELECT COUNT(*) FROM content.Lessons l WHERE l.ChapterId = h.Id AND l.ArchivedAtUtc IS NULL) AS Lessons,
                      (SELECT COUNT(*) FROM assessment.Questions q WHERE q.ChapterId = h.Id AND q.ArchivedAtUtc IS NULL) AS Qs,
                      (SELECT COUNT(*) FROM curriculum.Topics t WHERE t.ChapterId = h.Id) AS Topics
               FROM curriculum.Subjects s JOIN curriculum.AcademicClasses k ON k.Id = s.ClassId
               JOIN curriculum.Curricula c ON c.Id = k.CurriculumId JOIN curriculum.CurriculumBoards b ON b.Id = c.BoardId
               LEFT JOIN curriculum.Chapters h ON h.SubjectId = s.Id
               WHERE b.Code = 'KL-SCERT' AND k.GradeNumber = %s
               ORDER BY s.MediumLanguage, s.Sequence, h.Sequence""", (GRADE,))
for r in cur.fetchall():
    print(f"{r['M']} {r['Code']:6} {str(r['Seq']):>3} L{r['Lessons']} Q{r['Qs']} T{r['Topics']} | {r['Title']}")
